import { point, segment, triangle } from '@jaywoo0830a/logos';
import { dot, edge, mint, page, red, sky, teal } from '../_kit.js';

export const title = '중선과 넓이의 비';
export const question =
  '밑변 6, 높이 4인 삼각형에서 세 중선의 교점을 G라 하자. 한 중선의 분할비와 여섯 작은 삼각형 각각의 넓이는?';
export const solution =
  'G는 꼭짓점에서 2 대 1로 중선을 나눈다. 같은 높이와 같은 밑변을 비교하면 전체 넓이 12가 여섯 등분되어 각각 2다.';

const A = point(-3, -2),
  B = point(3, -2),
  C = point(1, 2),
  G = point.centroid(A, B, C);
const V = [A, B, C],
  mid = V.map((_, i) => point.midpoint(V[(i + 1) % 3], V[(i + 2) % 3]));
export const result = segment(A, G).length() / segment(G, mid[0]).length();

export default function draw() {
  return page(
    triangle(A, B, C).fill(sky),
    triangle(A, mid[2], G).fill(mint),
    V.map((p, i) => edge(p, mid[i], teal)),
    dot(G, 'G', red),
  );
}
