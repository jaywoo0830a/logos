import { bars } from '../_kit.js';

export const title = '원소 분석과 분자식';
export const question =
  'C 40.0%, H 6.67%, O 53.33%인 물질의 몰질량이 180 g/mol이다. 원자량 12,1,16으로 실험식과 분자식을 구하라.';
export const solution =
  '100 g 기준 몰수는 약 3.33,6.67,3.33이다. 최간단비 1 대 2 대 1에서 CH₂O를 얻는다. 식량 30의 6배이므로 C₆H₁₂O₆이다.';

const moles = [40 / 12, 6.67, 53.33 / 16],
  ratio = moles.map((n) => Math.round(n / Math.min(...moles)));
export const result = 180 / (ratio[0] * 12 + ratio[1] + ratio[2] * 16);

export default function draw() {
  return bars(['C', 'H', 'O'], moles, 'Amount in 100 g (mol)', 1);
}
