import { curve } from '@jaywoo0830a/logos';
import { dot, edge, page, red, teal } from '../_kit.js';

export const title = '나선의 회전 수와 호의 길이';
export const question = 'r=θ/6, 0≤θ≤4π에서 회전 수, 끝 반지름, 호의 길이를 구하라.';
export const solution =
  '두 바퀴를 돌아 반지름은 2π/3이다. 속력 √(1+θ²)/6을 적분하면 [θ√(1+θ²)+asinh θ]/12를 끝점에서 계산해 약 13.470을 얻는다.';

const end = 4 * Math.PI,
  r = (t) => t / 6;
export const result = (end * Math.hypot(1, end) + Math.asinh(end)) / 12;

export default function draw() {
  return page(
    curve.polar(r).on([0, end]).color(teal).stroke(2.5),
    edge([0, 0], [r(end), 0], red),
    dot([r(end), 0], 'P'),
    dot([0, 0], 'O'),
  );
}
