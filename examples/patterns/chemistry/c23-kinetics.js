import { chart, fn, mark } from '../_kit.js';

export const title = '일차 반응의 반감기';
export const question = '농도가 12분 동안 0.8 M에서 0.2 M로 감소했다. 일차 반응일 때 반감기와 18분의 농도는?';
export const solution = '1/4까지 두 번 감소했으므로 반감기는 6분이다. 18분에는 세 번 감소해 0.1 M다.';

const half = 12 / Math.log2(0.8 / 0.2),
  c = (t) => 0.8 * 2 ** (-t / half);
export const result = c(18);

export default function draw() {
  return chart(
    [0, 24],
    [0, 1],
    't (min)',
    '[A] (M)',
    fn(c, 0, 24),
    [6, 12, 18].map((t) => mark(t, c(t), c(t).toFixed(1))),
  );
}
