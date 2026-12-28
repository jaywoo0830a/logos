import { molecule } from '@jaywoo0830a/logos/chemistry';
import { blue, note, page } from '../_kit.js';

export const title = '에타인의 결합 차수';
export const question = 'H–C≡C–H의 공유 전자쌍 합과 각 탄소에 연결된 σ 결합 수를 구하라.';
export const solution =
  '삼중 결합은 σ 한 개와 π 두 개로 구성된다. 전체 공유 전자쌍은 5개이며 탄소 하나당 σ 결합 두 개가 선형으로 배치된다.';

const atoms = Object.fromEntries(['H', 'C', 'C', 'H'].map((symbol, i) => [String(i), { symbol, at: [2 * i - 3, 0] }]));
const bonds = [
  ['0', '1'],
  ['1', '2', 3],
  ['2', '3'],
];
export const result = bonds.reduce((n, [, , k = 1]) => n + k, 0);

export default function draw() {
  return page(molecule({ atoms, bonds }), note(0, 0.93, '180°', blue), note(0, -0.95, 'C₂H₂'));
}
