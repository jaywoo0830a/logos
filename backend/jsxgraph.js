// Scene IR → JSXGraph. HTML 속성과 인라인 스크립트의 이스케이프는 별개다.
const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const json = (v) => JSON.stringify(v).replaceAll('<', '\\u003c');

function attributes(d) {
  const color = d.color ?? '#203951';
  const filled = d.fill && d.fill !== 'none';
  return {
    strokeColor: color,
    strokeWidth: d.stroke ?? 1.5,
    strokeOpacity: d.opacity ?? 1,
    dash: d.dash ? 2 : 0,
    fillColor: filled ? d.fill : 'none',
    fillOpacity: filled ? (d.opacity ?? 1) : 0,
  };
}

export function irToJSXGraph(nodes, opts = {}) {
  const config = { boundingbox: opts.bbox ?? [-6, 6, 6, -6], keepaspectratio: !!opts.equal, axis: false, grid: false };
  const code = ['const board = JXG.JSXGraph.initBoard(' + json(opts.boardId ?? 'board') + ', ' + json(config) + ');'];
  function create(type, parents, attrs) {
    code.push("board.create('" + type + "', " + json(parents) + ', ' + json(attrs) + ');');
  }
  if (opts.axes) {
    create(
      'axis',
      [
        [0, 0],
        [1, 0],
      ],
      { name: opts.axesLabel?.x ?? 'x', withLabel: true },
    );
    create(
      'axis',
      [
        [0, 0],
        [0, 1],
      ],
      { name: opts.axesLabel?.y ?? 'y', withLabel: true },
    );
  }
  function text(x, y, value, d) {
    const attrs = {
      display: 'internal',
      parse: false,
      anchorX: { middle: 'middle', end: 'right' }[d.anchor] ?? 'left',
      anchorY: 'middle',
      strokeColor: d.color ?? '#203951',
      fontSize: d.font ?? 14,
      fixed: true,
    };
    const dx = d.dxPx ?? 0,
      dy = (d.dyPx ?? 0) - attrs.fontSize * 0.33;
    const sx = `${json(x)} + (${json(dx)})/board.unitX`;
    const sy = `${json(y)} - (${json(dy)})/board.unitY`;
    code.push(`board.create('text', [${sx}, ${sy}, ${json(String(value))}], ${json(attrs)});`);
  }
  for (const { kind, data: d } of nodes) {
    const style = attributes(d);
    switch (kind) {
      case 'path': {
        // M은 이전 곡선과 이어지지 않는다. JSXGraph curve는 x/y 배열을 각각 받는다.
        let xs = [],
          ys = [];
        function flush() {
          if (xs.length > 1) create('curve', [xs, ys], { ...style, lastArrow: !!d.head });
          xs = [];
          ys = [];
        }
        for (const op of d.ops) {
          if (op.op === 'M') flush();
          if (op.op === 'Z' || op.op === 'z') {
            xs.push(xs[0]);
            ys.push(ys[0]);
          } else {
            xs.push(op.x);
            ys.push(op.y);
          }
        }
        flush();
        break;
      }
      case 'polygon':
        create('polygon', d.pts, { ...style, vertices: { visible: false }, borders: style });
        break;
      case 'circle':
        create('circle', [[d.cx, d.cy], d.r], { ...style, center: { visible: false } });
        break;
      case 'point':
        create('point', [d.x, d.y], {
          name: d.label ?? '',
          withLabel: !!d.label,
          size: d.size ?? 2,
          label: { display: 'internal', parse: false, offset: [d.dxPx ?? 7, -(d.dyPx ?? -7)] },
          strokeColor: style.strokeColor,
          fillColor: d.open ? 'white' : style.strokeColor,
        });
        break;
      case 'arrow':
        create(
          'segment',
          [
            [d.x1, d.y1],
            [d.x2, d.y2],
          ],
          { ...style, lastArrow: !d.headless, point1: { visible: false }, point2: { visible: false } },
        );
        if (d.label) text((d.x1 + d.x2) / 2, (d.y1 + d.y2) / 2, d.label, { ...d, anchor: 'middle', dyPx: -6 });
        break;
      case 'text':
        text(d.x, d.y, d.text, d);
        break;
    }
  }
  return code.join('\n');
}

export function buildJSXGraphHTML(nodes, opts = {}) {
  const id = opts.boardId ?? 'board';
  const w = Number(opts.width ?? 500),
    h = Number(opts.height ?? 500);
  const cdn = 'https://cdn.jsdelivr.net/npm/jsxgraph@1.8.0/distrib/';
  return [
    '<!doctype html><html><head><meta charset="utf-8">',
    '<title>logos · JSXGraph</title>',
    '<script src="' + esc(opts.cdn ?? cdn + 'jsxgraphcore.js') + '"></script>',
    '<link rel="stylesheet" href="' + esc(opts.cdnCss ?? cdn + 'jsxgraph.css') + '">',
    '</head><body>',
    '<div id="' + esc(id) + '" class="jxgbox" style="width:' + w + 'px;height:' + h + 'px;"></div>',
    '<script>\n' + irToJSXGraph(nodes, opts) + '\n</script>',
    '</body></html>',
  ].join('\n');
}
export default irToJSXGraph;
