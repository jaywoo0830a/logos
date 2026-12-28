import { point, vector } from '@jaywoo0830a/logos';
import { molecule } from '@jaywoo0830a/logos/chemistry';
import { arrow, blue, guide, note, page, red } from '../_kit.js';

export const title = '물 분자의 극성과 벡터 합';
export const question =
  '결합각 104.5°인 H₂O에서 두 O–H 결합의 극성을 각각 산소 방향 크기 1.5 D의 화살표로 표현한다. 합의 크기와 방향은?';
export const solution =
  '좌우 성분이 상쇄된다. 각의 이등분선을 따라 산소 쪽으로 2×1.5cos(52.25°)≈1.84 D다. 결합 모형에서 얻은 값이다.';

const water = molecule('H2O').translate(-2.5, 0.4),
  O = water.anchor('O'),
  origin = point(2, -1),
  strength = 1.5;
const vectors = ['H1', 'H2'].map((id) => {
  const v = vector.between(water.anchor(id), O).v;
  return v.map((x) => (x * strength) / Math.hypot(...v));
});
const tips = vectors.map(([x, y]) => [origin.x + x, origin.y + y]);
const total = vectors.reduce((s, v) => s + v[1], 0);
export const result = total;

export default function draw() {
  return page(
    water,
    tips.map((p) => arrow(origin, p, blue)),
    arrow(origin, [origin.x, origin.y + total]),
    note(2, 1.42, total.toFixed(2) + ' D', red),
    guide([0, -2], [0, 2]),
  );
}
