import { bars } from '../_kit.js';

export const title = '열량계의 열용량과 몰 반응열';
export const question =
  '용액 100 g의 비열은 4.2 J/(g·K), 열량계 열용량은 80 J/K다. 0.05 mol이 반응해 4 K 오를 때 몰 반응열과 열량계를 무시한 오차를 구하라.';
export const solution =
  '흡수열은 (420+80)×4=2000 J이다. 반응열은 −40 kJ/mol이다. 열량계를 무시하면 −33.6 kJ/mol로 발열량을 16% 작게 본다.';

const solutionHeat = 100 * 4.2 * 4,
  calorimeterHeat = 80 * 4,
  n = 0.05;
export const result = -(solutionHeat + calorimeterHeat) / n / 1000;

export default function draw() {
  return bars(
    ['Solution', 'Calorimeter', 'Total'],
    [solutionHeat, calorimeterHeat, solutionHeat + calorimeterHeat],
    'Heat absorbed (J)',
    2,
  );
}
