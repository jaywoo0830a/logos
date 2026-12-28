import { blue, note, page, red, seq, teal, vessel } from '../_kit.js';

export const title = '한계 반응물과 남는 입자';
export const question = '2H₂+O₂→2H₂O에서 H₂ 8개와 O₂ 5개를 완전히 반응시키면 물과 남은 분자는 몇 개인가?';
export const solution =
  '반응 단위는 네 번이다. H₂가 모두 소모되고 물 8개와 O₂ 1개가 남는다. 파랑은 H₂, 빨강은 O₂, 초록은 H₂O다.';

const h = 8,
  o = 5,
  n = Math.min(Math.floor(h / 2), o);
export const result = 2 * n;

export default function draw() {
  return page(
    vessel(
      -3,
      1,
      seq(h, () => blue),
      'H₂',
    ),
    note(-1.5, 0, '+'),
    vessel(
      0,
      1,
      seq(o, () => red),
      'O₂',
    ),
    note(1.5, 0, '→'),
    vessel(
      3,
      1,
      [...seq(2 * n, () => teal), ...seq(o - n, () => red), ...seq(h - 2 * n, () => blue)],
      'Products + excess',
    ),
  );
}
