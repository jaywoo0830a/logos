// docs/spec/DSL.md `12 렌더러 파이프라인 — TikZ emitter (논문/책 삽입용)
// IR 노드를 TikZ(standalone) 문서로 방출. 좌표는 사용자 좌표계 그대로.
import { applyTransforms } from '../transform.js';
import { texLabel } from './tex-label.js';
import { nodeEmitter } from '../core/plugin.js';

function pt(d, x, y) {
  const [nx, ny] = d.transforms && d.transforms.length ? applyTransforms(d.transforms, [x, y]) : [x, y];
  const dx = nx < 1e-9 && nx > -1e-9 ? 0 : nx;
  const dy = ny < 1e-9 && ny > -1e-9 ? 0 : ny;
  return `${fmt(dx)},${fmt(dy)}`;
}
const fmt = (v) => {
  const n = Math.round(v * 1000) / 1000;
  return n === 0 ? '0' : String(n);
};

function color(c) {
  if (!/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(c)) return c;
  const hex = c.length === 4 ? c.slice(1).replace(/./g, '$&$&') : c.slice(1);
  const [r, g, b] = hex.match(/../g).map((h) => parseInt(h, 16));
  return '{rgb,255:red,' + r + ';green,' + g + ';blue,' + b + '}';
}

function style(d, ...extra) {
  return [
    d.dash && 'dashed',
    d.stroke > 1 && 'thick',
    d.color && 'draw=' + color(d.color),
    d.opacity != null && 'opacity=' + d.opacity,
    ...extra,
  ]
    .filter(Boolean)
    .join(', ');
}

function path(d) {
  return d.ops
    .map((o) => {
      if (o.op === 'Z' || o.op === 'z') return '-- cycle';
      return (o.op === 'M' ? '' : '-- ') + '(' + pt(d, o.x, o.y) + ')';
    })
    .join(' ');
}

function label(d) {
  const opts = [];
  if (d.color) opts.push('text=' + color(d.color));
  if (d.dxPx) opts.push('xshift=' + fmt(d.dxPx * 0.44) + 'pt');
  const dy = (d.dyPx ?? 0) - (d.font ?? 14) * 0.33;
  if (dy) opts.push('yshift=' + fmt(-dy * 0.44) + 'pt');
  if (d.anchor === 'start') opts.push('anchor=west');
  if (d.anchor === 'end') opts.push('anchor=east');
  const text = texLabel(d.text);
  const content = text.includes('$') ? text : `\\(${text}\\)`;
  return `\\node[${opts.join(',')}] at (${pt(d, d.x, d.y)}) {${content}};`;
}

export function emitTikZ(nodes, opts = {}) {
  const body = [];
  for (const n of nodes) {
    const d = n.data;
    const fill = d.fill && d.fill !== 'none' ? 'fill=' + color(d.fill) : null;
    switch (n.kind) {
      case 'path':
        body.push(`\\draw[${style(d, d.head && '->')}] ${path(d)};`);
        break;
      case 'polygon': {
        const ops = d.pts.map((p) => `(${pt(d, p[0], p[1])})`).join(' -- ');
        body.push(`\\draw[${style(d, fill)}] ${ops} -- cycle;`);
        break;
      }
      case 'circle':
        body.push(`\\draw[${style(d, fill)}] (${pt(d, d.cx, d.cy)}) circle (${fmt(d.r)});`);
        break;
      case 'point': {
        const opt = style(d, 'fill=' + (d.open ? 'white' : color(d.color ?? 'black')));
        body.push(`\\draw[${opt}] (${pt(d, d.x, d.y)}) circle (${fmt((d.size ?? 3.4) * 0.44)}pt);`);
        if (d.label) body.push(label({ ...d, text: d.label, anchor: 'start' }));
        break;
      }
      case 'text':
        body.push(label(d));
        break;
      case 'fillpath':
        body.push(`\\fill[${color(d.fill ?? 'black')}, opacity=${d.opacity ?? 0.3}] ${path(d)};`);
        break;
      case 'arrow': {
        const opt = style(d, !d.headless && '->');
        body.push(`\\draw[${opt}] (${pt(d, d.x1, d.y1)}) -- (${pt(d, d.x2, d.y2)});`);
        if (d.label) body.push(label({ ...d, text: d.label, x: (d.x1 + d.x2) / 2, y: (d.y1 + d.y2) / 2, dyPx: -6 }));
        break;
      }
      default:
        // 플러그인 노드 — `api.node(kind, { tikz })` emitter (문자열 반환 시 그대로 삽입)
        {
          const em = nodeEmitter('tikz', n.kind);
          const s = em ? em(n, opts) : null;
          if (s) body.push(s);
        }
        break;
    }
  }
  const pre = [
    '\\documentclass[tikz,border=2pt]{standalone}',
    '\\usepackage{pgfplots}',
    '\\pgfplotsset{compat=1.18}',
    '\\begin{document}',
    '\\begin{tikzpicture}[>=stealth, line cap=round, line join=round]',
  ];
  const post = ['\\end{tikzpicture}', '\\end{document}'];
  if (opts.standalone === false) return [pre.at(-1), ...body, post[0]].join('\n');
  return [...pre, ...body, ...post].join('\n');
}

export default emitTikZ;
