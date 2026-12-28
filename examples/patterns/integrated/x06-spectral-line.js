import { arrow, blue, edge, note, page, red } from '../_kit.js';

export const title = '수소 스펙트럼의 전이 에너지';
export const question =
  '수소 원자에서 n=3→2 전이가 일어난다. Eₙ=−13.6/n² eV, hc=1240 eV·nm를 사용해 에너지와 파장을 구하라.';
export const solution = '방출 에너지는 13.6(1/4−1/9)≈1.889 eV이다. 파장은 hc/ΔE≈656.5 nm로 가시광선의 붉은 영역이다.';

const energy = (n) => -13.6 / n ** 2,
  delta = energy(3) - energy(2),
  y = (n) => energy(n) * 1.38 + 2.45;
export const result = 1240 / delta;

export default function draw() {
  return page(
    [2, 3, 4, 5].map((n) => [edge([-3, y(n)], [2.5, y(n)], blue), note(3.15, y(n), 'n = ' + n)]),
    arrow([0, y(3)], [0, y(2)]),
    note(1.3, -1, result.toFixed(1) + ' nm', red),
  );
}
