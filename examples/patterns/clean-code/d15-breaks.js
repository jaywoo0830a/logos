import { point } from '@jaywoo0830a/logos';
import { blue, edge, page, seq } from '../_kit.js';

export const title = '불연속 구간을 분리하기';
export const question = '계단 함수의 점프가 실선으로 이어지지 않게 하라.';
export const solution = '수평 구간을 각각 생성하고 왼쪽은 닫힌 점, 오른쪽은 열린 점을 둔다.';

const steps = seq(5, (i) => {
  const x = 1.6 * i - 4,
    y = i - 2;
  return [
    edge([x, y], [x + 1.6, y], blue, 2.5),
    point(x, y).dot().size(4),
    point(x + 1.6, y)
      .dot({ open: true })
      .size(4),
  ];
});

export default function draw() {
  return page(steps);
}
