import { arrow, blue, disk, dot, guide, note, page, red, teal } from '../_kit.js';

export const title = '두 점전하의 전기장 영점';
export const question = 'x=−3에 +q, x=3에 +4q를 놓는다. 전기장이 0인 점과 중점에서의 전기장 방향을 구하라.';
export const solution =
  '두 전하 사이에서 거리 비가 1 대 2여야 한다. 왼쪽에서 2 떨어진 x=−1이고, 중점에서는 큰 전하의 영향으로 왼쪽이다.';

const x = -3 + 6 / (1 + Math.sqrt(4));
export const result = x;

export default function draw() {
  return page(
    guide([-4.5, 0], [4.5, 0]),
    disk([-3, 0], 0.36, '#ffe1ce', red),
    disk([3, 0], 0.65, '#ffe1ce', red),
    note(-3, 0, '+q'),
    note(3, 0, '+4q'),
    dot([x, 0], 'E = 0'),
    arrow([x, 0.7], [0.35, 0.7], teal),
    arrow([x, -0.7], [-2.35, -0.7], blue),
    note(-2, -1.5, '2'),
    note(1, -1.5, '4'),
  );
}
