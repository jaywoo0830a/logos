import { molecule } from '@jaywoo0830a/logos/chemistry';
import { note, page, teal } from '../_kit.js';

export const title = '암모니아의 전자 영역';
export const question = 'NH₃의 원자가전자 수, 중심 원자의 비공유 전자쌍 수와 분자 모양을 구하라.';
export const solution =
  'N이 5개, H 세 개가 3개를 내어 8개다. 결합 세 개에 6개를 쓰고 N에 한 쌍이 남는다. 실제 모양은 삼각뿔이며 그림은 평면 연결도다.';

const atoms = {
  N: { symbol: 'N', at: [0, 0.5], pairs: ['90°'] },
  H1: { symbol: 'H', at: [-2, -0.3] },
  H2: { symbol: 'H', at: [0, -1.6] },
  H3: { symbol: 'H', at: [2, -0.3] },
};
const bonds = ['H1', 'H2', 'H3'].map((id) => ['N', id]);
export const result = (5 + 3 - 2 * bonds.length) / 2;

export default function draw() {
  return page(molecule({ atoms, bonds }).representation('lewis').gap(0.43), note(0, 2, 'NH₃', teal, 20));
}
