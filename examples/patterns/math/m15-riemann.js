import { region } from '@jaywoo0830a/logos';
import { chart, dot, fn, red, seq, teal } from '../_kit.js';

export const title = '중점 합과 참값';
export const question = '구간 [0,2]를 네 등분해 f(x)=x²의 중점 합을 구하고 정적분 값과 비교하라.';
export const solution = '폭은 0.5, 중점은 0.25부터 1.75까지다. 합은 2.625로 적분값 8/3보다 1/24 작다.';

const f = (x) => x * x,
  n = 4,
  dx = 2 / n;
const heights = seq(n, (i) => f((i + 0.5) * dx));
export const result = dx * heights.reduce((a, b) => a + b, 0);

export default function draw() {
  return chart(
    [0, 2],
    [0, 4.4],
    'x',
    'x²',
    region.riemann(f).on([0, 2]).n(n).midpoint().fill(teal).opacity(0.35),
    fn(f, 0, 2),
    heights.map((h, i) => dot([(i + 0.5) * dx, h], '', red)),
  );
}
