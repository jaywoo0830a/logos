import { chart, dot, edge, fn, guide, red, teal } from '../_kit.js';

export const title = '뉴턴 방법의 두 단계';
export const question = 'x²=2의 양의 해를 초기값 2에서 두 번 보정하고 근삿값을 구하라.';
export const solution = '접선의 x절편은 (x+2/x)/2다. 2에서 3/2, 다시 17/12로 이동한다.';

const f = (x) => x * x - 2,
  next = (x) => (x + 2 / x) / 2;
const xs = [2, next(2)];
export const result = next(xs[1]);

export default function draw() {
  return chart(
    [1, 2.25],
    [-1, 3.2],
    'x',
    'x² − 2',
    fn(f, 1, 2.25),
    xs.map((x, i) => [
      guide([x, 0], [x, f(x)]),
      edge([x, f(x)], [next(x), 0], i ? teal : red),
      dot([next(x), 0], '', red),
    ]),
  );
}
