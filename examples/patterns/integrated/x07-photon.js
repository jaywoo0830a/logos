import { chart, fn, guide, mark, plum, teal } from '../_kit.js';

export const title = '광자 한 개에서 몰 에너지까지';
export const question =
  '파장 500 nm 광자 한 개와 1 mol의 에너지를 구하라. h=6.63×10⁻³⁴ J·s, c=3×10⁸ m/s, Nₐ=6.02×10²³ mol⁻¹이다.';
export const solution =
  '광자 에너지는 hc/λ=3.978×10⁻¹⁹ J다. 아보가드로 상수를 곱하고 kJ로 바꾸면 약 239.48 kJ/mol이다.';

const h = 6.63e-34,
  c = 3e8,
  NA = 6.02e23,
  E = (nm) => (h * c * NA) / (nm * 1e-9) / 1000;
export const result = E(500);

export default function draw() {
  return chart(
    [300, 800],
    [0, 450],
    'λ (nm)',
    'kJ/mol',
    fn(E, 300, 800, plum),
    mark(500, E(500), '500 nm', teal),
    guide([300, E(500)], [500, E(500)]),
  );
}
