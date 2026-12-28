// 2D 복합 도형. 로컬 도형과 연결점을 같은 좌표 변환으로 월드에 배치한다.
// 백엔드가 새 도메인을 몰라도 되도록 컴파일 시 기본 IR로 펼친다.
import { Drawable } from './drawable.js';
import { node } from './node.js';
import { registerTarget } from './plugin.js';
import { finite, positive, radians } from './measure.js';
import { point } from '../shapes/point.js';
import { transform, applyTransforms } from '../transform.js';

export function xyOf(p) {
  const a = p?.coords ?? p;
  if (!Array.isArray(a) || a.length !== 2) throw new TypeError('Expected a 2D point or [x, y]');
  return [finite(a[0], 'x'), finite(a[1], 'y')];
}

// 방향을 보존하는 닮음변환. 원의 반지름과 역변환한 클리핑 범위에도 같은 축척을 사용한다.
function frame(ts) {
  const map = (p) => xyOf(applyTransforms(ts, p));
  const [x, y] = map([0, 0]),
    u = map([1, 0]),
    v = map([0, 1]);
  const a = u[0] - x,
    b = u[1] - y;
  const scale = positive(Math.hypot(a, b), 'scale');
  if (Math.hypot(v[0] - x + b, v[1] - y - a) > scale * 1e-8)
    throw new RangeError('Component requires translation, rotation or uniform scale');
  const inverse = ([px, py]) => [
    ((px - x) * a + (py - y) * b) / scale ** 2,
    ((py - y) * a - (px - x) * b) / scale ** 2,
  ];
  return { map, scale, angle: Math.atan2(b, a), inverse };
}

function corners({ xmin, xmax, ymin, ymax }) {
  return [
    [xmin, ymin],
    [xmin, ymax],
    [xmax, ymin],
    [xmax, ymax],
  ];
}

function boundsOf(pts) {
  let xmin = Infinity,
    xmax = -Infinity,
    ymin = Infinity,
    ymax = -Infinity;
  for (const [x, y] of pts) {
    xmin = Math.min(xmin, x);
    xmax = Math.max(xmax, x);
    ymin = Math.min(ymin, y);
    ymax = Math.max(ymax, y);
  }
  return xmin === Infinity ? null : { xmin, xmax, ymin, ymax };
}

function extent({ kind, data: d }) {
  switch (kind) {
    case 'circle':
    case 'fillcircle':
    case 'ellipse': {
      const a = d.angle ?? 0,
        rx = d.r ?? d.rx,
        ry = d.r ?? d.ry;
      const x = Math.hypot(rx * Math.cos(a), ry * Math.sin(a));
      const y = Math.hypot(rx * Math.sin(a), ry * Math.cos(a));
      return [
        [d.cx - x, d.cy - y],
        [d.cx + x, d.cy + y],
      ];
    }
    case 'point':
    case 'text':
      return [[d.x, d.y]];
    case 'arrow':
      return [
        [d.x1, d.y1],
        [d.x2, d.y2],
      ];
    case 'rect':
      return [
        [d.x0, d.y0],
        [d.x1, d.y1],
      ];
    case 'fillrect':
      return [
        [d.x, 0],
        [d.x + d.w, d.y1],
      ];
    case 'polygon':
      return d.pts;
    case 'path':
    case 'fillpath':
      return d.ops.filter((o) => o.x != null).map((o) => [o.x, o.y]);
    default:
      return [];
  }
}

function place(n, f, conf) {
  if (!conf.transforms?.length && !n.data.transforms?.length && conf.opacity == null && conf.z == null) return n;
  const d = { ...n.data };
  if (d.transforms?.length) {
    f = frame([...d.transforms, ...(conf.transforms ?? [])]);
    delete d.transforms;
  }
  const { map, scale, angle } = f;
  let kind = n.kind;
  switch (kind) {
    case 'circle':
    case 'fillcircle':
    case 'ellipse':
      [d.cx, d.cy] = map([d.cx, d.cy]);
      if (kind === 'ellipse') {
        d.rx *= scale;
        d.ry *= scale;
        // SVG ellipses use the screen y-down convention.
        d.angle = (d.angle ?? 0) - angle;
      } else d.r *= scale;
      break;
    case 'text':
    case 'point':
      [d.x, d.y] = map([d.x, d.y]);
      break;
    case 'arrow':
      [d.x1, d.y1] = map([d.x1, d.y1]);
      [d.x2, d.y2] = map([d.x2, d.y2]);
      break;
    case 'path':
    case 'fillpath':
      d.ops = d.ops.map((o) => {
        if (o.op === 'Z' || o.op === 'z') return o;
        const [x, y] = map([o.x, o.y]);
        return { ...o, x, y };
      });
      break;
    case 'rect':
    case 'fillrect': {
      const { x0 = d.x, y0 = 0, x1 = d.x + d.w, y1 } = d;
      d.pts = [
        [x0, y0],
        [x1, y0],
        [x1, y1],
        [x0, y1],
      ].map(map);
      kind = 'polygon';
      break;
    }
    case 'polygon':
      d.pts = d.pts.map(map);
      break;
    default:
      if (conf.transforms?.length) throw new TypeError('Unsupported component IR: ' + kind);
  }
  if (conf.z != null) d.z = conf.z + (d.z ?? 0);
  if (conf.opacity != null) d.opacity = conf.opacity * (d.opacity ?? 1);
  if (d.style && d.opacity != null) d.style = { ...d.style, opacity: d.opacity };
  return node(kind, d, n.children);
}

const defaultWorld = { xmin: -5, xmax: 5, ymin: -5, ymax: 5 };

/** 새 분야는 parts()와 anchors()에 로컬 도형 배열과 이름별 좌표를 제공한다. */
export class Component extends Drawable {
  get prefersEqual() {
    return true;
  }
  parts() {
    return [];
  }
  anchors() {
    return {};
  }

  anchor(name) {
    const positions = this.anchors();
    if (!Object.hasOwn(positions, name)) throw new RangeError(this.kind + ' has no anchor "' + name + '"');
    return point(frame(this.conf.transforms).map(xyOf(positions[name])));
  }
  translate(dx, dy) {
    return this.apply(transform.translate(finite(dx, 'dx'), finite(dy, 'dy')));
  }
  rotate(angle, about) {
    const rotation = transform.rotate(radians(angle));
    return this.apply(about == null ? rotation : rotation.about(point(xyOf(about))));
  }
  scale(factor) {
    return this.apply(transform.scale(positive(factor, 'scale')));
  }
  bounds() {
    return boundsOf(this.toIR({ world: defaultWorld, dim: 2 }).flatMap(extent));
  }
  toIR(ctx = {}) {
    const f = frame(this.conf.transforms);
    const world = boundsOf(corners(ctx.world ?? defaultWorld).map(f.inverse));
    const local = { ...ctx, world };
    return this.parts().flatMap((part) => {
      if (typeof part?.toIR !== 'function') throw new TypeError(this.kind + ' expects Drawable children');
      return part.toIR(local).map((n) => place(n, f, this.conf));
    });
  }
}

/** 불변 그룹. withAnchor의 좌표는 언제나 로컬 좌표다. */
export class Group extends Component {
  constructor(parts = []) {
    super('group', { parts: [...parts], anchors: { origin: [0, 0] } });
  }
  parts() {
    return this.conf.parts;
  }
  anchors() {
    return this.conf.anchors;
  }
  add(...parts) {
    return this.set({ parts: [...this.parts(), ...parts.flat()] });
  }
  withAnchor(name, p) {
    if (typeof name !== 'string' || !name.trim()) throw new TypeError('Expected an anchor name');
    return this.set({ anchors: { ...this.anchors(), [name]: xyOf(p) } });
  }
  toIR(ctx) {
    const nodes = super.toIR(ctx);
    const style = {};
    for (const key of ['color', 'stroke', 'dash', 'fill']) if (this.conf[key] != null) style[key] = this.conf[key];
    if (!Object.keys(style).length) return nodes;
    return nodes.map((n) =>
      node(n.kind, { ...n.data, ...style, style: { ...(n.data.style ?? n.data), ...style } }, n.children),
    );
  }
}
export function group(...parts) {
  return new Group(parts.flat());
}
registerTarget('component', Component);
registerTarget('group', Group);
