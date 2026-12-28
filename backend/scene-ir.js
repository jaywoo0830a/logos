// Scene IR — 컴파일 결과. 다중 백엔드 진입점.
import { emitSVG } from './svg.js';
import { apply } from '../core/plugin.js';
import { emitTikZ } from './tikz.js';
import { irToAsymptote } from './asymptote.js';
import { buildJSXGraphHTML } from './jsxgraph.js';
import { katexRender, katexify, buildFigureHTML } from './katex.js';
import { relayout } from './layout.js';
import { applyHiddenLines } from './hidden.js';
import { STIX_STACK, STIX_LINK, resvgFontOptions } from './fonts.js';

const katexNs = { katexRender, katexify };

/**
 * 화면 밖이라 제외된 도형을 사용자에게 1회 알린다.
 * 조용히 잘라내면 "왜 안 보이지?" 로 이어지고, 대개 **단위 실수**가 원인이다
 * (예: world 단위인 `annotate.angle().arc({ radius })` 에 px 값을 준 경우).
 */
/**
 * 범례 확장 — `annotate.legend()` 표시자를 라벨 있는 도형들의 목록 상자로 바꾼다.
 * 상자는 월드 좌표 오른쪽 위에 놓인다(스케일/뷰와 무관하게 같은 자리).
 */
function expandLegend(nodes, world) {
  const marker = nodes.find((n) => n.kind === 'legend');
  const title = marker?.data?.title ?? null;
  const entries = [];
  for (const n of nodes) {
    if (n.kind === 'legend' || !n.data) continue;
    const label = n.data.label;
    if (!label) continue;
    const color = n.data.color || n.data.style?.color || n.data.fill || '#333';
    if (entries.some((e) => e.label === label)) continue; // 같은 라벨은 한 번만
    entries.push({ label: String(label), color });
  }
  if (!entries.length) return nodes.filter((n) => n.kind !== 'legend');
  const w = world || { xmin: -1, xmax: 1, ymin: -1, ymax: 1 };
  const spanY = Math.abs(w.ymax - w.ymin) || 1;
  const spanX = Math.abs(w.xmax - w.xmin) || 1;
  const rowH = spanY / 14;
  const boxW = spanX * 0.3;
  const x1 = w.xmax - spanX * 0.02;
  const x0 = x1 - boxW;
  const top = w.ymax - spanY * 0.04 - (title ? rowH * 0.6 : 0);
  const box = {
    kind: 'rect',
    data: {
      x0,
      x1,
      y0: top - entries.length * rowH - rowH * 0.4,
      y1: top + rowH * 0.4,
      fill: '#ffffff',
      opacity: 0.85,
      style: { color: '#94a3b8', stroke: 1 },
    },
  };
  const out = [box];
  if (title)
    out.push({
      kind: 'text',
      data: { x: x0 + boxW * 0.06, y: top, text: String(title), font: 13, bold: true, anchor: 'start', color: '#111' },
    });
  entries.forEach((e, i) => {
    const y = top - (i + 0.5) * rowH;
    out.push({
      kind: 'rect',
      data: {
        x0: x0 + boxW * 0.06,
        x1: x0 + boxW * 0.06 + spanX * 0.03,
        y0: y - rowH * 0.22,
        y1: y + rowH * 0.22,
        fill: e.color,
        opacity: 1,
        style: {},
      },
    });
    out.push({
      kind: 'text',
      data: {
        x: x0 + boxW * 0.14,
        y,
        text: e.label,
        font: 12,
        anchor: 'start',
        color: '#222',
        math: /\\|\^|_/.test(e.label),
      },
    });
  });
  return nodes.filter((n) => n.kind !== 'legend').concat(out);
}

export function warnOutOfView(kinds) {
  const uniq = [...new Set(kinds)];
  const head = uniq.slice(0, 6).join(', ');
  console.warn(
    `logos: 화면(뷰) 밖 도형 ${kinds.length}개를 렌더에서 제외했습니다 [${head}${uniq.length > 6 ? ', …' : ''}]. ` +
      '좌표/단위를 확인하세요 (예: arc({radius}) · dimension().offset() 은 world 단위).',
  );
}

export class SceneIR {
  constructor(o) {
    this.o = o;
  }

  /** IR 노드 순회 — `[...ir]` · `for (const n of ir)` 로 노드에 바로 접근한다(A7). */
  [Symbol.iterator]() {
    return this.o.nodes[Symbol.iterator]();
  }

  _map() {
    const { world, size, equal } = this.o;
    const [W, H] = size;
    const xr = world.xmax - world.xmin,
      yr = world.ymax - world.ymin;
    let ox = 0,
      oy = 0,
      sx,
      sy,
      scale;
    if (equal) {
      sx = W / xr;
      sy = H / yr;
      scale = Math.min(sx, sy);
      ox = (W - xr * scale) / 2;
      oy = (H - yr * scale) / 2;
      sx = scale;
      sy = scale; // equal: 양축 동일 스케일
    } else {
      sx = W / xr;
      sy = H / yr;
      scale = Math.min(sx, sy);
    }
    const map = (x, y) => [ox + (x - world.xmin) * sx, oy + (world.ymax - y) * sy];
    return { map, scale, scaleX: sx, scaleY: sy, W, H };
  }

  toSVG(opts = {}) {
    const m = this._map();
    const td = this.o.themeDef || {};
    // 라벨 자동 배치(옵션) — world 좌표는 유지, 화면 오프셋만 조정.
    let nodes = this.o.nodes;
    if (this.o.dim === 3 && opts.hiddenLine !== false) nodes = applyHiddenLines(nodes, m.map, m.W, m.H);
    if (this.o.layout && opts.layout !== false) nodes = relayout(nodes, m.map, m.W, m.H);
    // 플러그인 훅 — 'ir:svg'(노드 손질) · 'svg'(완성된 SVG 문자열 후처리)
    nodes = apply('ir:svg', nodes, { ir: this, map: m.map, W: m.W, H: m.H }) || nodes;
    // 범례(`annotate.legend()`) — 라벨 달린 도형을 모아 오른쪽 위에 상자를 만든다.
    if (nodes.some((n) => n.kind === 'legend')) nodes = expandLegend(nodes, this.o.world);
    // 화면 밖 primitive 는 방출하지 않는다(resvg 래스터 패닉 방지) — 무엇이 잘렸는지 기록.
    const cullReport = [];
    const svg = emitSVG(nodes, {
      ...m,
      world: this.o.world,
      math: opts.math,
      bg: td.bg || '#ffffff',
      font: opts.font || STIX_STACK, // 모든 텍스트 = STIX Two Math
      fontMath: opts.fontMath || STIX_STACK,
      axisColor: td.axisColor,
      gridColor: td.gridColor,
      labelColor: td.labelColor,
      pointColor: td.pointColor,
      strokeDefault: td.strokeDefault,
      cull: opts.cull,
      cullMargin: opts.cullMargin,
      safe: opts.safe,
      cullReport,
    });
    /** 마지막 `toSVG()`/`toPNG()` 에서 화면 밖이라 제외된 노드 종류 목록. */
    this.cullReport = cullReport;
    if (opts.warnOutOfView && cullReport.length) warnOutOfView(cullReport);
    return apply('svg', svg, { ir: this, map: m.map }) || svg;
  }

  toTikZ(opts = {}) {
    const tikz = emitTikZ(this.o.nodes, opts);
    return apply('tikz', tikz, { ir: this }) || tikz;
  }

  // ── docs/extend/ADAPT.md 외부엔진 어댑터 백엔드 ──────────────
  /** Asymptote 소스 생성 (2D) — ADAPT §2·3 */
  toAsymptote(opts = {}) {
    return irToAsymptote(this.o.nodes, opts);
  }

  /** node-tikzjax(WASM)로 TikZ → SVG — ADAPT §4 */
  async toTikZSVG(opts = {}) {
    const { irToTikZSVG } = await import('./tikzjax.js');
    return irToTikZSVG(this, opts);
  }

  /** JSXGraph 인터랙티브 HTML — ADAPT §2 (선택) */
  toJSXGraphHTML(opts = {}) {
    const { world: w, size, equal } = this.o;
    return buildJSXGraphHTML(this.o.nodes, {
      bbox: [w.xmin, w.ymax, w.xmax, w.ymin],
      width: size[0],
      height: size[1],
      equal,
      ...opts,
    });
  }

  /** KaTeX 조판된 <figure> HTML — ADAPT §4 (좌표는 world→screen 매핑 적용) */
  toHTML(opts = {}) {
    const { katexRender, katexify } = katexNs;
    const { map } = this._map();
    const rows = [];
    const renderText = (v) => (typeof v?.toLatex === 'function' ? katexRender(v.toLatex()) : katexify(v));
    for (const nd of this.o.nodes) {
      const d = nd.data;
      if (nd.kind === 'text') {
        const [x, y] = map(d.x, d.y);
        rows.push(
          `<div class="logos-text" style="position:absolute;left:${(x + (d.dxPx || 0)).toFixed(1)}px;top:${(y + (d.dyPx || 0)).toFixed(1)}px">${renderText(d.text)}</div>`,
        );
      } else if (nd.kind === 'point' && d.label) {
        const [x, y] = map(d.x, d.y);
        rows.push(
          `<div class="logos-label" style="position:absolute;left:${x.toFixed(1)}px;top:${y.toFixed(1)}px">${renderText(d.label)}</div>`,
        );
      }
    }
    return buildFigureHTML(rows);
  }

  toJSON() {
    return {
      dim: this.o.dim,
      world: this.o.world,
      size: this.o.size,
      nodes: this.o.nodes.map((n) => ({ kind: n.kind, data: n.data })),
    };
  }

  toReact() {
    return this.toSVG();
  }

  /**
   * P0-4: SVG → PNG 래스터화. `@resvg/resvg-js` 가 설치돼 있으면 동작한다.
   * (없으면 명확히 안내). math 기본값은 폰트 비의존 'text' — foreignObject 는 래스터에서 소실되므로.
   */
  async toPNG(opts = {}) {
    let Resvg;
    try {
      ({ Resvg } = await import('@resvg/resvg-js'));
    } catch (cause) {
      if (cause.code !== 'ERR_MODULE_NOT_FOUND') {
        throw new Error('toPNG(): @resvg/resvg-js 로딩 실패 — ' + cause.message, { cause });
      }
      throw new Error(
        'toPNG() 는 @resvg/resvg-js 가 필요합니다. `npm i -D @resvg/resvg-js` 후 사용하세요. (대안: toSVG())',
        { cause },
      );
    }
    // safe: 화면 밖 도형 제거 + 뷰 클리핑 — resvg 래스터의 하드 크래시(abort) 방지 패스.
    const svg = this.toSVG({ math: opts.math || 'text', safe: true });
    // 3D 씬은 투영상 화면 밖 도형이 정상적으로 흔하다 — 경고는 2D 에서만(단위 실수 신호).
    if (opts.warnOutOfView !== false && this.o.dim !== 3 && this.cullReport?.length) warnOutOfView(this.cullReport);
    const r = new Resvg(svg, {
      background: opts.background || 'white',
      fitTo: { mode: 'zoom', value: opts.scale || 1 },
      ...resvgFontOptions(),
    });
    return r.render().asPng();
  }
  toPDF() {
    throw new Error('toPDF() requires pdf-lib. Not bundled. Use toTikZ()/toSVG() instead.');
  }
  toCanvas() {
    throw new Error('toCanvas(ctx) requires a canvas implementation. Not bundled.');
  }
}

// ── subplots / panels ────────────────────────────
const escAttr = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * 여러 figure(SceneIR)를 그리드로 합친다 (matplotlib subplots 대응).
 * 각 figure 는 중첩 <svg x,y> 로 배치되며 자체 viewBox 스케일을 유지한다.
 *
 * `cell` 을 생략하면 **figure 들의 `.size()` 중 최댓값을 셀 크기로 자동 사용**한다
 * (셀보다 큰 서브씬이 이웃 패널을 침범해 겹치는 사고 방지).
 * @param {SceneIR[]} figures
 * @param {Object} [opts] { cols, cell, gap, pad, title(suptitle), background, scale, math, tight }
 */
export function panels(figures, opts = {}) {
  const cols = opts.cols || figures.length || 1;
  const rows = Math.ceil(figures.length / cols);
  const sizes = figures.map((f) => (f && f.o && Array.isArray(f.o.size) ? f.o.size : null)).filter(Boolean);
  const auto = sizes.length ? [Math.max(...sizes.map((s) => s[0])), Math.max(...sizes.map((s) => s[1]))] : null;
  const [cw, ch] = opts.cell || auto || [600, 600];
  const tight = !!opts.tight;
  const gap = opts.gap ?? (tight ? 4 : 16);
  const outer = opts.pad ?? (tight ? 8 : gap);
  const titleH = opts.title ? (tight ? 34 : 44) : 0;
  const W = cols * cw + (cols - 1) * gap + 2 * outer;
  const H = rows * ch + (rows - 1) * gap + 2 * outer + titleH;
  const bg = opts.background || '#ffffff';
  return {
    width: W,
    height: H,
    toSVG(so = {}) {
      const parts = figures.map((f, i) => {
        const r = Math.floor(i / cols),
          c = i % cols;
        const x = outer + c * (cw + gap);
        const y = titleH + outer + r * (ch + gap);
        // 중첩 SVG도 id를 공유한다. 다른 패널의 화살촉·그라디언트가 섞이지 않게 한다.
        return f
          .toSVG(so)
          .replace(/(\bid="|url\(#)(lgbg|lgsArrow\d+|logosClip\d+|logosGrad\d+)/g, '$1panel' + i + '-$2')
          .replace(/^<svg /, `<svg x="${x}" y="${y}" `);
      });
      const t = opts.title
        ? `<text x="${W / 2}" y="${titleH * 0.72}" font-size="20" font-weight="bold" text-anchor="middle" fill="#222">${escAttr(opts.title)}</text>`
        : '';
      return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="100%" height="100%" fill="${bg}"/>${t}${parts.join('\n')}</svg>`;
    },
    toTikZ() {
      return figures.map((f) => f.toTikZ({ standalone: true })).join('\n\n');
    },
    async toPNG(o = {}) {
      let Resvg;
      try {
        ({ Resvg } = await import('@resvg/resvg-js'));
      } catch {
        throw new Error('toPNG() 는 @resvg/resvg-js 가 필요합니다. `npm i -D @resvg/resvg-js`');
      }
      const svg = this.toSVG({ math: o.math || 'text', safe: true });
      // 패널 안에서 잘린 도형도 알린다(각 figure 가 자기 cullReport 를 들고 있다).
      if (o.warnOutOfView !== false) {
        const culled = figures.flatMap((f) => (f && f.o && f.o.dim !== 3 ? f.cullReport || [] : []));
        if (culled.length) warnOutOfView(culled);
      }
      const r = new Resvg(svg, {
        background: o.background || 'white',
        fitTo: { mode: 'zoom', value: o.scale || 1 },
        ...resvgFontOptions(),
      });
      return r.render().asPng();
    },
  };
}

export default SceneIR;
