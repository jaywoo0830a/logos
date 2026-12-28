import { chart, dot, fn, mark, plum, red } from '../_kit.js';

export const title = '동위원소 붕괴와 방사능 비';
export const question =
  '반감기 6시간인 동위원소가 처음에 80 μmol 있다. 15시간 뒤 물질량과 처음에 대한 방사능 비율을 구하라.';
export const solution =
  '남은 비율은 2⁻²·⁵≈0.1768이다. 약 14.14 μmol이 남고 붕괴상수가 같으므로 방사능도 처음의 17.68%다.';

const half = 6,
  n = (t) => 80 * 2 ** (-t / half);
export const result = n(15);

export default function draw() {
  return chart(
    [0, 30],
    [0, 90],
    't (h)',
    'n (μmol)',
    fn(n, 0, 30, plum),
    [6, 12, 18, 24].map((t) => dot([t, n(t)], '', plum)),
    mark(15, n(15), '14.14', red, 14, -18),
  );
}
