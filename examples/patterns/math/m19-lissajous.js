import { curve } from '@jaywoo0830a/logos';
import { blue, dot, guide, page, red, teal } from '../_kit.js';

export const title = '매개곡선의 이중점';
export const question = 'x=3sin t, y=2sin 2t에서 t=0과 π에 공통인 점과 두 접선 기울기를 구하라.';
export const solution = '둘 다 원점이다. dy/dx=4cos(2t)/(3cos t)이므로 각각 4/3과 −4/3이다.';

const at = (t) => [3 * Math.sin(t), 2 * Math.sin(2 * t)];
const slope = (t) => (4 * Math.cos(2 * t)) / (3 * Math.cos(t));
const tangent = (t, color) => guide([-1.8, -1.8 * slope(t)], [1.8, 1.8 * slope(t)], color);
export const result = slope(Math.PI);

export default function draw() {
  return page(
    curve
      .parametric(at)
      .on([0, 2 * Math.PI])
      .color(blue)
      .stroke(2.5),
    tangent(0, red),
    tangent(Math.PI, teal),
    dot(at(0), 'O'),
  );
}
