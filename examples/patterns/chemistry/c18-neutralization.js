import { chart, dot, fn, guide, red, teal } from '../_kit.js';

export const title = '당량점 전후의 pH';
export const question =
  '25°C에서 일양성자 강산 0.1 M 20 mL에 0.1 M 일가 강염기를 더한다. 당량점 부피와 30 mL 첨가 시 pH는?';
export const solution =
  '2 mmol이 중화되는 20 mL에서 pH는 7이다. 30 mL에서는 OH⁻ 1 mmol이 총 50 mL에 남아 0.02 M이므로 pH≈12.30이다.';

const pH = (v) => {
  const excess = (2 - 0.1 * v) / (20 + v);
  return excess === 0 ? 7 : excess > 0 ? -Math.log10(excess) : 14 + Math.log10(-excess);
};
export const result = pH(30);

export default function draw() {
  return chart(
    [0, 40],
    [0, 14],
    'V (mL)',
    'pH',
    fn(pH, 0, 19.999),
    fn(pH, 20.001, 40),
    guide([20, pH(19.999)], [20, pH(20.001)]),
    dot([20, 7], '7', red),
    dot([30, pH(30)], '12.30', teal, 8, 19),
  );
}
