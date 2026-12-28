import { blue, box, mint, note, page, teal } from '../_kit.js';

export const title = '혼합 기체의 부분 압력과 질량 분율';
export const question =
  '질소 3 mol, 산소 2 mol이 250 kPa를 만든다. 산소의 부분 압력과 질량 분율을 구하라. 몰질량은 각각 28,32다.';
export const solution = '산소의 몰분율은 2/5라 부분 압력은 100 kPa다. 질량 분율은 64/(84+64)≈43.24%로 몰분율과 다르다.';

const n = 3,
  o = 2,
  f = o / (n + o),
  w = (o * 32) / (n * 28 + o * 32);
function row(y, value, label) {
  return [
    box(-3, y, 6 * (1 - value), 0.85),
    box(3 - 6 * value, y, 6 * value, 0.85, mint, teal),
    note(-3.8, y + 0.42, label),
    note(3 - 3 * value, y + 0.42, (value * 100).toFixed(1) + '%'),
  ];
}
export const result = 100 * w;

export default function draw() {
  return page(row(0.6, f, 'mol'), row(-1.4, w, 'mass'), note(-1.5, 2, 'N₂', blue), note(1.5, 2, 'O₂', teal));
}
