import { point } from '@jaywoo0830a/logos';
import { molecule } from '@jaywoo0830a/logos/chemistry';
import { arrow, blue, note, page } from '../_kit.js';

export const title = '선형 분자의 쌍극자 상쇄';
export const question =
  '직선형 O=C=O의 두 극성 화살표 길이가 2 D로 같다. 실제 합과 가상으로 결합각을 120°로 줄였을 때 합을 비교하라.';
export const solution =
  '180°에서는 상쇄되어 0이다. 가상 120° 모형에서는 수직 성분이 더해져 4cos60°=2 D다. 실제 CO₂의 평형 구조는 선형이다.';

const model = molecule('CO2').translate(0, 1.4),
  pivot = point(0, -1.9);
const tips = [30, 150].map((a) =>
  point(2 * Math.cos((a * Math.PI) / 180), pivot.y + 2 * Math.sin((a * Math.PI) / 180)),
);
export const result = 4 * Math.cos(Math.PI / 3);

export default function draw() {
  return page(
    model,
    [-1, 1].map((s) => arrow([0, 0.85], [2 * s, 0.85], blue)),
    tips.map((p) => arrow(pivot, p, blue)),
    arrow(pivot, [0, 0.1]),
    note(2.9, -1.2, '120°'),
    note(2.9, 1.4, '180°'),
  );
}
