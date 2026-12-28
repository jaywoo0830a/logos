import { bars } from '../_kit.js';

export const title = '평균 결합 에너지로 반응열 추정';
export const question =
  'H₂+Cl₂→2HCl에서 H–H, Cl–Cl, H–Cl 결합 에너지를 각각 436,243,431 kJ/mol로 놓는다. 반응열과 HCl 1 mol당 값은?';
export const solution = '끊는 데 679 kJ가 들고 형성할 때 862 kJ가 방출된다. 반응식당 −183 kJ, HCl 1 mol당 −91.5 kJ다.';

const broken = 436 + 243,
  formed = 2 * 431;
export const result = (broken - formed) / 2;

export default function draw() {
  return bars(['H–H', 'Cl–Cl', 'Break', 'Form'], [436, 243, broken, formed], 'Bond energy (kJ/mol)', 3);
}
