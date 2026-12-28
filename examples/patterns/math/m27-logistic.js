import { chart, fn, guide, mark, red, teal } from '../_kit.js';

export const title = '로지스틱 곡선의 변곡점';
export const question = 'N=100/(1+9e⁻ᵗ)일 때 증가율이 최대인 시각과 그 증가율은?';
export const solution = 'N′=N(1−N/100)은 N=50일 때 최대 25다. 이때 9e⁻ᵗ=1이므로 t=ln 9이다.';

const f = (t) => 100 / (1 + 9 * Math.exp(-t)),
  t0 = Math.log(9),
  slope = f(t0) * (1 - f(t0) / 100);
export const result = slope;

export default function draw() {
  return chart(
    [0, 6],
    [0, 110],
    't',
    'N',
    fn(f, 0, 6),
    fn((t) => 50 + slope * (t - t0), t0 - 1.6, t0 + 1.6, teal),
    mark(t0, 50, '', red),
    guide([0, 100], [6, 100]),
  );
}
