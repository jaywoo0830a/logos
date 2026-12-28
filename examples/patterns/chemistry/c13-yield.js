import { bars } from '../_kit.js';

export const title = '생성물 회수율과 질량 보존';
export const question =
  '이론상 반응물 16 g과 64 g이 모두 두 생성물 44 g과 36 g으로 바뀐다. 첫 생성물 회수량이 37.4 g일 때 수득률과 미회수량은?';
export const solution = '반응 전후 총질량은 80 g이다. 첫 생성물의 회수 수득률은 37.4/44=85%이며 미회수량은 6.6 g이다.';

const total = 16 + 64,
  first = total - 36,
  actual = 37.4;
export const result = (actual / first) * 100;

export default function draw() {
  return bars(['A', 'B', 'P (theory)', 'Q', 'P (found)'], [16, 64, first, 36, actual], 'Mass (g)', 4);
}
