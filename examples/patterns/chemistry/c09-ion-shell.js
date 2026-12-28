import { group, point } from '@jaywoo0830a/logos';
import { arrow, blue, disk, gray, note, page, red, seq } from '../_kit.js';

export const title = '전자 이동과 이온 전하';
export const question =
  '전자 배치가 2,8,1인 중성 원자와 2,8,7인 원자 사이에서 전자 1개가 이동한다. 이온의 전하와 전자 수는?';
export const solution =
  '왼쪽은 전자 1개를 잃어 10개인 Na⁺, 오른쪽은 받아 18개인 Cl⁻가 된다. 그림은 이동 전의 껍질 모형이다.';

const sodium = [2, 8, 1],
  chlorine = [2, 8, 7];
function atom(x, name, shells) {
  return group(
    note(0, 0, name),
    shells.map((n, j) => disk([0, 0], 0.63 + 0.51 * j, 'none', gray)),
    ...shells.map((n, j) =>
      seq(n, (i) =>
        point
          .polar(0.63 + 0.51 * j, (2 * Math.PI * i) / n)
          .dot()
          .color(j === 2 ? red : blue),
      ),
    ),
  ).translate(x, 0);
}
export const result = chlorine.reduce((sum, n) => sum + n, 0) + 1;

export default function draw() {
  return page(atom(-2.6, 'Na', sodium), atom(2.6, 'Cl', chlorine), arrow([-1, 0], [0.8, 0]), note(0, 0.36, 'e⁻', red));
}
