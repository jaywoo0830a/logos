// 장치의 기하 도식. 스프링 상수, 장력, 가속도는 그림의 길이에서 추론하지 않는다.
import { Component, xyOf } from '../../core/component.js';
import { positive, radians, inUnit } from '../../core/measure.js';
import { point } from '../../shapes/point.js';
import { segment } from '../../shapes/segment.js';
import { circle } from '../../shapes/circle.js';
import { arcCore } from '../../shapes/arc.js';
import { annotate } from '../../annotate.js';

const ink = '#203951';
class Spring extends Component {
  constructor(a, b) {
    super('spring', { start: xyOf(a), end: xyOf(b), turns: 8, width: 0.48 });
    if (segment(a, b).length() === 0) throw new RangeError('Spring endpoints must be distinct');
  }
  turns(n) {
    if (!Number.isInteger(n) || n < 1 || n > 512) throw new RangeError('Expected 1 to 512 turns');
    return this.set({ turns: n });
  }
  width(w) {
    return this.set({ width: positive(w, 'width') });
  }
  anchors() {
    const { start, end } = this.conf;
    return { start, end, center: [(start[0] + end[0]) / 2, (start[1] + end[1]) / 2] };
  }
  parts() {
    const { start, end, turns, width, color, stroke } = this.conf;
    const dx = end[0] - start[0],
      dy = end[1] - start[1],
      length = Math.hypot(dx, dy);
    const at = (t, d = 0) => [start[0] + dx * t - (d * dy) / length, start[1] + dy * t + (d * dx) / length];
    const pts = [start, at(0.12)];
    for (let i = 0; i < 2 * turns; i++)
      pts.push(at(0.12 + (0.76 * (i + 0.5)) / (2 * turns), ((i % 2 ? -1 : 1) * width) / 2));
    pts.push(at(0.88), end);
    return pts.slice(1).map((p, i) =>
      segment(pts[i], p)
        .color(color ?? ink)
        .stroke(stroke ?? 2),
    );
  }
}

class Pulley extends Component {
  constructor(center) {
    super('pulley', { center: xyOf(center), radius: 0.65 });
  }
  radius(r) {
    return this.set({ radius: positive(r, 'radius') });
  }
  anchors() {
    const { center, radius: r } = this.conf,
      [x, y] = center;
    return { center, top: [x, y + r], bottom: [x, y - r], left: [x - r, y], right: [x + r, y] };
  }
  parts() {
    const { center, radius: r, color = ink, stroke = 2, fill = '#eef3f6' } = this.conf;
    const disk = circle.center(point(center));
    return [
      disk.radius(r).color(color).stroke(stroke).fill(fill),
      disk
        .radius(r * 0.77)
        .color(color)
        .stroke(1),
      disk
        .radius(r * 0.13)
        .color(color)
        .fill(color),
    ];
  }
}

/** 줄의 물리적 길이(m)와 도면의 축척을 분리한 단진자. 각은 아래쪽 수직선 기준. */
class Pendulum extends Component {
  constructor(pivot) {
    super('pendulum', { pivot: xyOf(pivot), length: 1, perMeter: 1, angle: 0, radius: 0.12 });
  }
  length(m) {
    return this.set({ length: positive(inUnit(m, 'm'), 'length') });
  }
  perMeter(k) {
    return this.set({ perMeter: positive(k, 'perMeter') });
  }
  angle(a) {
    return this.set({ angle: radians(a) });
  }
  radius(r) {
    return this.set({ radius: positive(r, 'radius') });
  }
  smallAnglePeriod(g = 9.81) {
    return 2 * Math.PI * Math.sqrt(this.conf.length / positive(inUnit(g, 'm/s²'), 'g'));
  }
  anchors() {
    const { pivot, length, perMeter, angle } = this.conf;
    const r = length * perMeter,
      [x, y] = pivot;
    return { pivot, bob: [x + r * Math.sin(angle), y - r * Math.cos(angle)], equilibrium: [x, y - r] };
  }
  parts() {
    const { pivot, bob } = this.anchors(),
      { color = ink, stroke = 2, fill = '#207b94', radius, label } = this.conf;
    const parts = [
      segment(pivot, bob).color(color).stroke(stroke),
      point(pivot).dot().color(color),
      circle.center(point(bob)).radius(radius).fill(fill).color(color).stroke(stroke),
    ];
    if (label) parts.push(annotate.text(bob).label(label).anchor('middle').offset(0, 22).color(color));
    return parts;
  }
}

// 위쪽 반원을 지나는 줄. 접점을 도르래에서 읽어 반지름을 바꿔도 어긋나지 않는다.
export function overPulley(wheel, left, right) {
  const a = wheel.anchor('left'),
    b = wheel.anchor('right'),
    o = wheel.anchor('center');
  const angle = Math.atan2(b.y - o.y, b.x - o.x);
  return [
    segment(left, a),
    arcCore.circular(o, Math.hypot(b.x - o.x, b.y - o.y), angle, angle + Math.PI),
    segment(b, right),
  ];
}
export function spring(a, b) {
  return new Spring(a, b);
}
export function pulley(center = [0, 0]) {
  return new Pulley(center);
}
export function pendulum(pivot = [0, 0]) {
  return new Pendulum(pivot);
}
