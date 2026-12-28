import { curve, point, polygon } from '@jaywoo0830a/logos';
import { blue, dot, mint, page, red, seq } from '../_kit.js';

export const title = '장미 곡선 한 잎의 넓이';
export const question = 'r=2cos(3θ)의 잎 수와 한 잎의 넓이는?';
export const solution = '원점을 연속으로 지나는 −π/6부터 π/6까지가 한 잎이다. r²/2를 적분하면 π/3이고 잎은 세 개다.';

const r = (t) => 2 * Math.cos(3 * t);
const n = 60,
  step = Math.PI / (3 * n),
  theta = (i) => (i - n / 2) * step;
const petal = seq(n + 1, (i) => point.polar(r(theta(i)), theta(i)));
const sectors = seq(n, (i) => (r(theta(i + 0.5)) ** 2 * step) / 2);
export const result = sectors.reduce((sum, area) => sum + area, 0);

export default function draw() {
  return page(
    polygon(...petal).fill(mint),
    curve.polar(r).on([0, Math.PI]).color(blue).stroke(2.4),
    dot([0, 0], 'O', red, -20, 5),
  );
}
