import { chart, fn, guide, mark } from '../_kit.js';

export const title = '기체의 몰질량과 밀도';
export const question =
  '300 K, 100 kPa에서 부피 4.986 L인 이상기체 질량이 8.8 g이다. R=8.31 L·kPa/(mol·K)일 때 몰질량과 밀도는?';
export const solution = 'n=PV/RT=0.2 mol이다. 몰질량은 44 g/mol이고 밀도는 8.8/4.986≈1.765 g/L다.';

const R = 8.31,
  T = 300,
  P = 100,
  V = 4.986,
  mass = 8.8,
  n = (P * V) / (R * T);
const pressure = (v) => (n * R * T) / v;
export const result = mass / n;

export default function draw() {
  return chart(
    [2, 12],
    [0, 280],
    'V (L)',
    'P (kPa)',
    fn(pressure, 2, 12),
    mark(V, P, '4.986 L'),
    guide([2, P], [V, P]),
  );
}
