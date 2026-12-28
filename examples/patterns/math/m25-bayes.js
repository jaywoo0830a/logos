import { box, mint, note, page, red, teal } from '../_kit.js';

export const title = '넓이로 구하는 조건부확률';
export const question = '두 공장 A,B가 60%,40%를 생산하고 불량률이 10%,20%다. 불량품이 B에서 왔을 확률은?';
export const solution = '불량품 비율은 0.06+0.08=0.14다. B의 불량품 면적 0.08을 나누면 4/7이다.';

const a = 0.6,
  pa = 0.1,
  pb = 0.2;
export const result = ((1 - a) * pb) / (a * pa + (1 - a) * pb);

export default function draw() {
  return page(
    box(-4, -2, 8 * a, 4),
    box(0.8, -2, 3.2, 4, mint, teal),
    box(-4, -2, 8 * a, 4 * pa, '#ffe3cf', red),
    box(0.8, -2, 3.2, 4 * pb, '#ffd5c8', red),
    note(-1.6, 0.45, 'A  60%'),
    note(2.4, 0.45, 'B  40%'),
    note(-1.6, -1.8, '6%', red),
    note(2.4, -1.6, '8%', red),
  );
}
