import { arrow, edge, face, ink, note, page, teal } from '../_kit.js';

export const title = '유압 장치의 힘과 변위';
export const question = '면적 2 cm² 피스톤을 50 N으로 12 cm 누른다. 반대쪽 면적이 8 cm²일 때 힘과 상승 거리는?';
export const solution =
  '압력은 같아 힘이 4배인 200 N이 된다. 부피 보존으로 상승 거리는 3 cm이고 두 쪽의 일은 6 J로 같다.';

const ratio = 8 / 2;
export const result = 12 / ratio;

export default function draw() {
  return page(
    face([
      [-3.5, 1],
      [-2.5, 1],
      [-2.5, -1],
      [0.5, -1],
      [0.5, 0.3],
      [3.5, 0.3],
      [3.5, -2],
      [-3.5, -2],
    ]),
    edge([-3.5, 1], [-2.5, 1], ink, 6),
    edge([0.5, 0.3], [3.5, 0.3], ink, 6),
    arrow([-3, 2], [-3, 1]),
    arrow([2, 0.3], [2, 2], teal),
    note(-3, 2.4, '50 N'),
    note(2, 2.4, '200 N'),
    note(-3, 0, '2 cm²'),
    note(2, -0.4, '8 cm²'),
  );
}
