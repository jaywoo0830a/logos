import { arrow, edge, face, note, page, teal } from '../_kit.js';

export const title = '사다리의 운동과 넓이 변화율';
export const question =
  '길이 5인 사다리의 밑이 벽에서 3만큼 떨어졌다. 바깥으로 초당 2만큼 움직일 때 위 끝의 속도와 삼각형 넓이 변화율은?';
export const solution = '높이는 4다. x²+y²=25를 미분해 y′=−1.5를 얻고, (xy/2)′=(8−4.5)/2=1.75다.';

const x = 3,
  y = Math.sqrt(25 - x * x),
  dx = 2,
  dy = (-x * dx) / y;
export const result = (dx * y + x * dy) / 2;

export default function draw() {
  return page(
    face([
      [-2, -2],
      [1, -2],
      [-2, 2],
    ]),
    edge([-2, 2], [1, -2], teal, 4),
    arrow([1, -2], [3, -2]),
    arrow([-2, 2], [-2, 2 + dy]),
    note(2, -1.6, '2'),
    note(-2.65, 1, 'y′'),
    note(-0.45, -2.4, '3'),
  );
}
