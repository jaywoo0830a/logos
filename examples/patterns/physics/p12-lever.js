import { arrow, blue, edge, face, ink, mint, note, page, teal } from '../_kit.js';

export const title = '지렛대의 평형과 받침힘';
export const question =
  '무게 없는 막대에서 왼쪽 2 m에 30 N, 오른쪽 3 m에 미지의 힘을 아래로 가한다. 평형에 필요한 힘과 받침힘은?';
export const solution = '토크 평형으로 30×2=F×3이므로 F=20 N이다. 수직방향 합이 0이므로 받침힘은 50 N이다.';

const left = 30,
  right = (left * 2) / 3;
export const result = left + right;

export default function draw() {
  return page(
    face(
      [
        [-0.5, -0.65],
        [0.5, -0.65],
        [0, 0],
      ],
      mint,
      teal,
    ),
    edge([-3, 0], [4, 0], ink, 5),
    arrow([-2, 1.5], [-2, 0]),
    arrow([3, 1], [3, 0]),
    arrow([0, -2.5], [0, 0], blue),
    note(-2, 1.9, '30 N'),
    note(3, 1.4, 'F'),
    note(-1, 0.35, '2 m'),
    note(1.5, 0.35, '3 m'),
  );
}
