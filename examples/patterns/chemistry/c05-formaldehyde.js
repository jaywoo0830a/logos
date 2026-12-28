import { molecule } from '@jaywoo0830a/logos/chemistry';
import { blue, note, page } from '../_kit.js';

export const title = '카보닐기의 전자 배치';
export const question = 'CH₂O에서 H 둘을 C에 연결한다. 옥텟을 만족하는 C–O 결합 차수와 산소의 형식 전하는?';
export const solution = '원자가전자 12개 중 네 쌍이 결합에 쓰인다. C=O는 이중 결합이고 O의 형식 전하는 6−4−2=0이다.';

const atoms = {
  C: { symbol: 'C', at: [0, 0] },
  O: { symbol: 'O', at: [2, 0], pairs: ['60°', '300°'] },
  H1: { symbol: 'H', at: [-1, 1.73] },
  H2: { symbol: 'H', at: [-1, -1.73] },
};
const bonds = [
  ['C', 'O', 2],
  ['H1', 'C'],
  ['H2', 'C'],
];
export const result = 6 - 2 * atoms.O.pairs.length - bonds[0][2];

export default function draw() {
  return page(molecule({ atoms, bonds }).representation('lewis').gap(0.4), note(-3, 0, 'CH₂O', blue, 19));
}
