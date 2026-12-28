import { chart, dot, edge, fn, note, red, teal } from '../_kit.js';

export const title = '관찰값과 모형을 구분하기';
export const question = '측정값을 잇는 실선과 회귀식의 혼동을 피하려면?';
export const solution = '관찰값은 점으로, 가정한 식은 연속선으로 그린다. 한 점에서만 잔차를 강조한다.';

const data = [
    [1, 1.6],
    [2, 2.4],
    [3, 4.4],
    [4, 4.3],
    [5, 5.6],
  ],
  fit = (x) => x + 0.5;
const [x, y] = data[2];
export const result = y - fit(x);

export default function draw() {
  return chart(
    [0, 6],
    [0, 7],
    'x',
    'y',
    fn(fit, 0, 6),
    edge([x, fit(x)], [x, y], red, 3),
    data.map((p) => dot(p, '', teal)),
    note(3.6, 3.75, 'error', red, 14),
  );
}
