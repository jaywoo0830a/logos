import { mat, transform } from '@jaywoo0830a/logos';
import { arrow, face, mint, page, teal } from '../_kit.js';

export const title = '선형변환과 넓이 배율';
export const question = '행렬 [[2,1],[1,2]]가 단위 정사각형을 옮긴 뒤 네 꼭짓점의 좌표와 넓이를 구하라.';
export const solution = '두 열이 변의 벡터다. 꼭짓점은 (0,0),(2,1),(3,3),(1,2)이고 행렬식의 절댓값은 3이다.';

const A = mat([
    [2, 1],
    [1, 2],
  ]),
  unit = [
    [0, 0],
    [1, 0],
    [1, 1],
    [0, 1],
  ],
  offset = transform.translate(-1.5, -1.5);
export const result = Math.abs(A.det);

export default function draw() {
  return page(
    face(
      unit.map((p) => A.apply(p)),
      mint,
      teal,
    ).apply(offset),
    face(unit).apply(offset),
    arrow([-1.5, -1.5], [0.5, -0.5]),
    arrow([-1.5, -1.5], [-0.5, 0.5]),
  );
}
