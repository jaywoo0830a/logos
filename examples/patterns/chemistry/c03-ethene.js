import { molecule } from '@jaywoo0830a/logos/chemistry';
import { note, page, teal } from '../_kit.js';

export const title = '에텐의 σ 결합과 π 결합';
export const question = 'C₂H₄의 구조에서 σ, π 결합 수와 각 탄소의 전자 영역 수를 구하라.';
export const solution =
  'C–H 네 개와 C=C의 첫 결합은 σ 결합이다. 남은 하나는 π 결합이므로 각각 5개와 1개다. 각 탄소의 전자 영역은 3개다.';

const atoms = { A: { symbol: 'C', at: [-1, 0] }, B: { symbol: 'C', at: [1, 0] } };
const bonds = [['A', 'B', 2]];
for (const x of [-1, 1])
  for (const y of [-1, 1]) {
    const id = 'H' + bonds.length;
    atoms[id] = { symbol: 'H', at: [x * 2.15, y * 1.85] };
    bonds.push([x < 0 ? 'A' : 'B', id]);
  }
export const result = bonds.length;

export default function draw() {
  return page(molecule({ atoms, bonds }).gap(0.36), note(0, 0.64, 'σ + π', teal));
}
