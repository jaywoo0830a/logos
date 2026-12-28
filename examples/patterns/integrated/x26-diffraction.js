import { arrow, blue, disk, edge, gray, note, page, seq, teal } from '../_kit.js';

export const title = '원자 배열과 역격자 간격';
export const question =
  '단일 층의 산란점 간격이 0.20 nm에서 0.25 nm로 늘었다. 공간 주파수를 1/d로 정의할 때 피크의 이동률과 두 값을 구하라.';
export const solution =
  '피크 위치는 5 nm⁻¹에서 4 nm⁻¹로 20% 감소한다. 실공간의 간격이 25% 늘어날 때 역공간의 간격은 1/1.25배가 된다.';

const d1 = 0.2,
  d2 = 0.25;
function row(d, y, color) {
  return [
    seq(6, (i) => disk([-4 + 3 * d * i, y], 0.12, color, color)),
    arrow([0.55, y], [1.45, y], gray),
    edge([1.8, y - 0.45], [4.2, y - 0.45]),
    edge([1.8 + 0.42 / d, y - 0.45], [1.8 + 0.42 / d, y + 0.45], color, 3),
    note(-2.1, y + 0.53, d + ' nm'),
    note(3, y + 0.87, 1 / d + ' nm⁻¹', color),
  ];
}
export const result = 100 * (1 - d1 / d2);

export default function draw() {
  return page(row(d1, 1.2, blue), row(d2, -1.3, teal));
}
