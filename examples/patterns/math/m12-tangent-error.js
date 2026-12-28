import { chart, dot, edge, fn, red, teal } from '../_kit.js';

export const title = '접선 근사 오차';
export const question = '√x를 x=4의 접선으로 근사할 때 x=9에서 오차의 부호와 크기는?';
export const solution = '접선은 2+(x−4)/4다. x=9에서 3.25로 실제 3보다 0.25 크다. 곡선이 아래로 오목해 과대평가한다.';

const f = Math.sqrt,
  t = (x) => 2 + (x - 4) / 4;
export const result = t(9) - f(9);

export default function draw() {
  return chart(
    [0, 10],
    [0, 4],
    'x',
    'y',
    fn(f, 0, 10),
    fn(t, 0, 10, teal),
    dot([4, 2], 'T', red, 5, 17),
    edge([9, f(9)], [9, t(9)], red, 4),
  );
}
