import { chart, dot, fn, red } from '../_kit.js';

export const title = '공통 이온에 따른 용해도';
export const question = 'AB(s)⇌A⁺+B⁻의 용해도곱이 10⁻⁸이다. 순수한 물과 B⁻가 0.01 M인 용액에서 몰 용해도를 비교하라.';
export const solution =
  '순수한 물에서 s=10⁻⁴ M이다. 공통 이온이 있으면 s(0.01+s)=10⁻⁸로 약 10⁻⁶ M이다. 약 100배 차이가 난다.';

const K = 1e-8,
  s = (c) => (2 * K) / (Math.sqrt(c * c + 4 * K) + c);
export const result = s(0.01);

export default function draw() {
  return chart(
    [-6, -2],
    [-6.5, -3.5],
    'log₁₀ [B⁻]₀',
    'log₁₀ s',
    fn((x) => Math.log10(s(10 ** x)), -6, -2),
    dot([-2, Math.log10(s(0.01))], '', red),
  );
}
