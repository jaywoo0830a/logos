import { spring } from '@jaywoo0830a/logos/physics';
import { disk, mint, note, page, teal } from '../_kit.js';

export const title = '동위원소 치환에 따른 진동수';
export const question =
  '두 원자의 결합을 같은 k인 용수철로 본다. HCl과 DCl에서 H, D, Cl의 상대 질량이 1,2,35일 때 진동수 비 ν(DCl)/ν(HCl)는?';
export const solution =
  '환산질량 μ=m₁m₂/(m₁+m₂)를 사용한다. ν는 1/√μ에 비례해 비는 √(37/72)≈0.717이다. 아래 구의 크기는 질량의 차이를 강조한 것이다.';

const mu = (m) => (35 * m) / (35 + m);
const ratio = Math.sqrt(mu(1) / mu(2));
function bond(y, m) {
  const r = 0.28 * Math.sqrt(m);
  return [
    disk([-2.6, y], r),
    spring([-2.6 + r, y], [1.95, y]).turns(10),
    disk([2.6, y], 0.65, mint, teal),
    note(-2.6, y, m === 1 ? 'H' : 'D'),
    note(2.6, y, 'Cl'),
  ];
}
export const result = ratio;

export default function draw() {
  return page(bond(1.2, 1), bond(-1.2, 2));
}
