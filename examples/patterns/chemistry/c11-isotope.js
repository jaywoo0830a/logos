import { bars } from '../_kit.js';

export const title = '동위원소의 존재비 역산';
export const question =
  '질량이 35 u와 37 u인 두 동위원소의 평균이 35.5 u다. 각각의 존재비와 200개 중 무거운 원자 수의 기댓값은?';
export const solution =
  '가벼운 쪽에서 0.5 u 올라갔으므로 무거운 동위원소의 비율은 0.5/2=25%다. 나머지는 75%, 무거운 원자는 평균 50개다.';

const heavy = (35.5 - 35) / (37 - 35);
export const result = 200 * heavy;

export default function draw() {
  return bars(['35 u', '37 u'], [(1 - heavy) * 100, heavy * 100], 'Abundance (%)', 1);
}
