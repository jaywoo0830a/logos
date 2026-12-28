import { molecule } from '@jaywoo0830a/logos/chemistry';
import { blue, note, page, teal } from '../_kit.js';

export const title = '불화 수소의 옥텟';
export const question = 'HF의 결합 전자와 비공유 전자를 나누고 H와 F 주위의 전자 수를 각각 세어라.';
export const solution =
  '공유한 두 전자는 양쪽에서 모두 센다. F에는 비공유 전자가 6개 있어 옥텟, H에는 2개가 있어 듀엣을 이룬다.';

const atoms = { H: { symbol: 'H', at: [-1.4, 0] }, F: { symbol: 'F', at: [1.4, 0], pairs: [0, '90°', '270°'] } };
export const result = 2 + 2 * atoms.F.pairs.length;

export default function draw() {
  return page(
    molecule({ atoms, bonds: [['H', 'F']] })
      .representation('lewis')
      .gap(0.47)
      .font(30),
    note(-1.4, -1.3, '2 e⁻', blue),
    note(1.4, -1.3, '8 e⁻', teal),
  );
}
