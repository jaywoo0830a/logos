// 세계 좌표는 그림의 길이, 힘은 N, 질량은 kg. 각도 규약은 point.polar와 같다.
import { Component, group, xyOf } from '../../core/component.js';
import { finite, inUnit, positive, radians } from '../../core/measure.js';
import { point } from '../../shapes/point.js';
import { segment } from '../../shapes/segment.js';
import { polygon } from '../../shapes/polygon.js';
import { annotate } from '../../annotate.js';

const ink = '#203951';
const add = ([x, y], [u, v], t = 1) => [x + t * u, y + t * v];
const direction = (angle) => [Math.cos(angle), Math.sin(angle)];
const normal = ([x, y]) => [-y, x];
const gravity = (g) => positive(inUnit(g, 'm/s²'), 'g');
const mass = (m) => positive(inUnit(m, 'kg'), 'mass');

function fraction(t) {
  if (finite(t, 'fraction') < 0 || t > 1) throw new RangeError('fraction must be in [0, 1]');
  return t;
}

export class InclinedPlane extends Component {
  constructor() {
    super('inclinedPlane', { start: [0, 0], angle: Math.PI / 6, length: 6 });
  }
  at(p) {
    return this.set({ start: xyOf(p) });
  }
  length(value) {
    return this.set({ length: positive(value, 'length') });
  }
  angle(value) {
    const angle = radians(value);
    if (Math.abs(angle) >= Math.PI / 2)
      throw new RangeError('Incline must be between -90° and 90° (numeric angles are radians)');
    return this.set({ angle });
  }
  anchors() {
    const { start, angle, length } = this.conf;
    const end = add(start, direction(angle), length);
    return {
      start,
      end,
      foot: angle >= 0 ? [end[0], start[1]] : [start[0], end[1]],
      center: add(start, direction(angle), length / 2),
    };
  }
  pointAt(t) {
    const a = this.anchor('start'),
      b = this.anchor('end');
    return point(add(a.coords, [b.x - a.x, b.y - a.y], fraction(t)));
  }
  parts() {
    const c = this.conf;
    const { start, end, foot } = this.anchors();
    const surface = segment(start, end)
      .color(c.color ?? ink)
      .stroke(c.stroke ?? 2.4);
    if (c.angle === 0) return [surface];
    return [
      polygon(point(start), point(end), point(foot))
        .fill(c.fill ?? '#eef3f6')
        .color(c.color ?? '#8196a7')
        .stroke(1.3),
      surface,
    ];
  }
}

export function inclinedPlane() {
  return new InclinedPlane();
}

export class Block extends Component {
  constructor() {
    super('block', { mass: 1, width: 1.35, height: 0.88, center: [0, 0] });
  }
  mass(m) {
    return this.set({ mass: mass(m) });
  }
  size(w, h) {
    return this.set({ width: positive(w, 'width'), height: positive(h, 'height') });
  }
  at(p) {
    return this.set({ center: xyOf(p), plane: null });
  }
  on(plane, t = 0.5) {
    if (!(plane instanceof InclinedPlane)) throw new TypeError('on() expects an inclinedPlane');
    return this.set({ plane, t: fraction(t) });
  }
  anchors() {
    const { plane, width, height, t } = this.conf;
    let center = this.conf.center,
      u = [1, 0];
    if (plane) {
      const a = plane.anchor('start'),
        b = plane.anchor('end');
      const length = Math.hypot(b.x - a.x, b.y - a.y);
      u = [(b.x - a.x) / length, (b.y - a.y) / length];
      center = add(plane.pointAt(t).coords, normal(u), height / 2);
    }
    const v = normal(u);
    const at = (i, j) => add(add(center, u, (i * width) / 2), v, (j * height) / 2);
    return {
      center,
      top: at(0, 1),
      bottom: at(0, -1),
      left: at(-1, 0),
      right: at(1, 0),
      topLeft: at(-1, 1),
      topRight: at(1, 1),
      bottomLeft: at(-1, -1),
      bottomRight: at(1, -1),
    };
  }
  parts() {
    const c = this.conf,
      a = this.anchors();
    const face = polygon(point(a.bottomLeft), point(a.bottomRight), point(a.topRight), point(a.topLeft))
      .fill(c.fill ?? '#d8eaf6')
      .color(c.color ?? ink)
      .stroke(c.stroke ?? 2);
    const parts = [face];
    if (c.label)
      parts.push(
        annotate
          .text(a.center)
          .label(c.label)
          .anchor('middle')
          .offset(c.labelOff?.dx ?? 0, c.labelOff?.dy ?? 5)
          .color(c.color ?? ink)
          .font(c.font ?? 16),
      );
    return parts;
  }
}
export function block() {
  return new Block();
}

// 힘을 물체의 중심에서 그리는 질점 모형. 도면 축척을 바꿔도 벡터의 수치는 그대로다.
export class Force extends Component {
  constructor(origin, vector, label, color) {
    super('force', { origin: xyOf(origin), vector: xyOf(vector), label, color, perNewton: 0.2 });
  }
  get vector() {
    return [...this.conf.vector];
  }
  get magnitude() {
    return Math.hypot(...this.vector);
  }
  at(p) {
    return this.set({ origin: xyOf(p) });
  }
  perNewton(k) {
    return this.set({ perNewton: positive(k, 'perNewton') });
  }
  anchors() {
    const { origin, vector, perNewton } = this.conf;
    return { tail: origin, tip: add(origin, vector, perNewton) };
  }
  parts() {
    if (this.magnitude === 0) return [];
    const c = this.conf,
      { tail, tip } = this.anchors();
    const parts = [
      annotate
        .arrow(tail, tip)
        .stroke(c.stroke ?? 2.2)
        .color(c.color)
        .dash(c.dash),
    ];
    if (c.label) {
      const [x, y] = c.vector.map((v) => v / this.magnitude);
      const off = c.labelOff ?? {};
      parts.push(
        annotate
          .text(tip)
          .label(c.label)
          .color(c.color)
          .font(c.font ?? 17)
          .anchor(Math.abs(x) < 0.25 ? 'middle' : x > 0 ? 'start' : 'end')
          .offset(off.dx ?? x * 13, off.dy ?? 5 - y * 17),
      );
    }
    return parts;
  }
}

function weight(body, g) {
  if (!(body instanceof Block)) throw new TypeError('Expected a block');
  return body.conf.mass * gravity(g);
}

// 정지한 지지면, 법선 가속도 0, 수직항력 외에는 중력만 법선 성분을 갖는 경우.
function contact(body, g) {
  const mg = weight(body, g);
  const { plane, t } = body.conf;
  if (!plane) throw new RangeError('Contact requires block().on(plane)');
  const base = body.anchor('bottom'),
    p = plane.pointAt(t);
  const a = plane.anchor('start'),
    b = plane.anchor('end');
  const length = Math.hypot(b.x - a.x, b.y - a.y);
  const u = [(b.x - a.x) / length, (b.y - a.y) / length],
    v = normal(u);
  const center = body.anchor('center');
  if (
    v[1] <= 0 ||
    Math.hypot(p.x - base.x, p.y - base.y) > 1e-8 ||
    Math.abs((center.x - p.x) * u[0] + (center.y - p.y) * u[1]) > 1e-8 ||
    (center.x - p.x) * v[0] + (center.y - p.y) * v[1] <= 0
  )
    throw new RangeError('Block must rest on top of its supporting plane');
  return { u, v, N: mg * v[1] };
}

export const force = {
  gravity(body, { g = 9.81 } = {}) {
    const mg = weight(body, g);
    return new Force(body.anchor('center'), [0, -mg], 'mg', '#bf462d');
  },
  normal(body, { g = 9.81 } = {}) {
    const { v, N } = contact(body, g);
    return new Force(
      body.anchor('center'),
      v.map((x) => x * N),
      'N',
      '#1268a5',
    );
  },
  /** 운동 마찰. motion은 경사면의 시작→끝 방향 또는 그 반대다. */
  friction(body, { mu, motion, g = 9.81 } = {}) {
    if (finite(mu, 'mu') < 0) throw new RangeError('mu must be nonnegative');
    if (!['forward', 'backward'].includes(motion)) throw new RangeError('motion must be forward or backward');
    const { u, N } = contact(body, g);
    const sign = motion === 'forward' ? -1 : 1;
    return new Force(
      body.anchor('center'),
      u.map((x) => sign * x * mu * N),
      'f',
      '#087763',
    );
  },
  /** 평형점에서 축의 양의 방향으로 늘어난 길이를 양수로 둔다. */
  hooke(origin, { stiffness, extension, angle = 0 } = {}) {
    const k = positive(inUnit(stiffness, 'N/m'), 'stiffness');
    const f = -k * inUnit(extension, 'm');
    return new Force(
      origin,
      direction(radians(angle)).map((x) => x * f),
      'F',
      '#1268a5',
    );
  },
  applied(origin, fx, fy) {
    return new Force(origin, [inUnit(fx, 'N'), inUnit(fy, 'N')], 'F', ink);
  },
  resultant(...forces) {
    if (!forces.length || forces.some((f) => !(f instanceof Force))) throw new TypeError('Expected one or more forces');
    const vector = forces.reduce((sum, f) => add(sum, f.vector), [0, 0]);
    return new Force(forces[0].conf.origin, vector, 'R', '#744a97');
  },
};

/** 자유물체도. 표시할 힘은 사용자가 명시하며, 모두 같은 축척과 원점을 쓴다. */
export function freeBody(body, forces, { perNewton = 0.2 } = {}) {
  if (!Array.isArray(forces) || !forces.length || forces.some((f) => !(f instanceof Force)))
    throw new TypeError('freeBody expects a non-empty array of forces');
  const center = body.anchor('center');
  return group(
    forces.map((f) => f.at(center).perNewton(perNewton)),
    center.dot().size(4).color(ink),
  ).withAnchor('center', center);
}
