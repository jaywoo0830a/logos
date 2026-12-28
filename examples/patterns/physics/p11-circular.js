import { arrow, blue, disk, dot, gray, note, page, red, teal } from '../_kit.js';

export const title = '원의 꼭대기에서의 장력';
export const question =
  '줄 길이 2 m, 질량 1 kg, 꼭대기 속력 6 m/s다. g=10 m/s²일 때 장력과 줄이 느슨해지지 않을 최소 속력을 구하라.';
export const solution = '중심을 향하는 두 힘의 합은 18 N이다. 장력은 8 N이고 장력이 0인 경계 속력은 √20 m/s다.';

const r = 2,
  v = 6,
  g = 10,
  T = (v * v) / r - g;
export const result = T;

export default function draw() {
  return page(
    disk([0, 0], r, 'white', gray).dash([4, 5]),
    dot([0, 2], 'P'),
    arrow([0, 2], [-2.2, 2], teal),
    note(-1.1, 2.4, 'v'),
    arrow([-0.13, 2], [-0.13, 2 - g * 0.15]),
    arrow([0.13, 2], [0.13, 2 - T * 0.15], blue),
    note(-0.55, 1, 'mg', red),
    note(0.49, 1, 'T', blue),
    dot([0, 0], 'O'),
  );
}
