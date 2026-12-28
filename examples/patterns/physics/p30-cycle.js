import { arrow, blue, chart, face, note, teal } from '../_kit.js';

export const title = '압력과 부피로 구하는 순일';
export const question =
  '기체가 부피 1~4 L, 압력 100~300 kPa인 직사각형 순환을 시계 방향으로 돈다. 기체가 한 순일과 한 주기 순열량은?';
export const solution =
  '팽창 일 900 J와 압축 일 −300 J를 합치면 600 J다. 내부에너지 변화가 0이라 순흡수 열량도 600 J다.';

const V1 = 1,
  V2 = 4,
  P1 = 100,
  P2 = 300;
const cycle = [
  [1, 100],
  [1, 300],
  [4, 300],
  [4, 100],
];
export const result = (V2 - V1) * (P2 - P1);

export default function draw() {
  return chart(
    [0, 5],
    [0, 400],
    'V (L)',
    'P (kPa)',
    face(cycle),
    cycle.map((p, i) => arrow(p, cycle[(i + 1) % 4], teal)),
    note(2.5, 200, '600 J', blue, 20),
  );
}
