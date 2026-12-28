import { disk, edge, mint, note, page, seq, teal } from '../_kit.js';

export const title = '기름 막에서 분자 길이 추정';
export const question =
  '부피 0.5 mm³의 물질이 반지름 20 cm의 원형 단분자막에 고르게 퍼졌다. 막 두께와 반지름이 2배일 때 두께 비는?';
export const solution =
  'V=5×10⁻¹⁰ m³를 π(0.2)²로 나누면 약 3.98 nm다. 같은 부피에서 두께는 반지름의 제곱에 반비례해 1/4로 준다.';

const volume = 0.5e-9,
  thickness = (r) => (volume / (Math.PI * r * r)) * 1e9;
export const result = thickness(0.2);

export default function draw() {
  return page(
    disk([-2.4, 0], 1.85, mint, teal),
    edge([-2.4, 0], [-0.55, 0]),
    note(-1.5, 0.3, '20 cm'),
    seq(9, (i) => [edge([0.6 + 0.42 * i, -0.7], [0.6 + 0.42 * i, 0.68], teal), disk([0.6 + 0.42 * i, 0.78], 0.15)]),
    note(2.28, -1.3, thickness(0.2).toFixed(2) + ' nm'),
  );
}
