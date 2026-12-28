import { group } from '@jaywoo0830a/logos';
import { molecule } from '@jaywoo0830a/logos/chemistry';
import { note, page, teal } from '../_kit.js';

export const title = '오존의 공명과 평균 결합 차수';
export const question = 'O₃의 두 동등한 루이스 구조에서 중심과 단일 결합 말단의 형식 전하, 평균 결합 차수를 구하라.';
export const solution =
  '중심 O는 +1, 단일 결합 말단 O는 −1이다. 이중 결합 위치를 바꾼 두 기여 구조가 동등하여 실제 두 결합의 평균 차수는 각각 1.5다.';

function ozone(sign = 1) {
  const atoms = {
    A: { symbol: 'O', at: [-1.46 * sign, -0.55], pairs: ['90°', sign > 0 ? '180°' : 0, '270°'] },
    B: { symbol: 'O', at: [0, 0.42], pairs: ['90°'] },
    C: { symbol: 'O', at: [1.46 * sign, -0.55], pairs: [sign > 0 ? 0 : '180°', '270°'] },
  };
  return group(
    molecule({
      atoms,
      bonds: [
        ['A', 'B'],
        ['B', 'C', 2],
      ],
    })
      .representation('lewis')
      .font(19),
    note(-1.95 * sign, -0.2, '−'),
    note(0.4, 0.7, '+'),
  );
}
const left = ozone();
export const result = (1 + 2) / 2;

export default function draw() {
  return page(left.translate(-2.45, 0), ozone(-1).translate(2.45, 0), note(0, 0, '↔', teal, 26));
}
