import { chart, dot, fn, red, shade } from '../_kit.js';

export const title = '이중 슬릿의 밝은 무늬';
export const question =
  '파장 600 nm, 슬릿 간격 0.3 mm, 스크린 거리 2 m다. 작은 각도 근사에서 무늬 간격과 양쪽 2차 밝은 무늬 사이 거리는?';
export const solution = 'Δy=λL/d=4 mm다. 양쪽 2차 무늬는 중심에서 각각 8 mm이므로 서로 16 mm 떨어진다.';

const spacing = ((600e-9 * 2) / 0.0003) * 1000,
  I = (x) => Math.cos((Math.PI * x) / spacing) ** 2;
export const result = spacing * 4;

export default function draw() {
  return chart(
    [-10, 10],
    [0, 1.2],
    'y (mm)',
    'I / I₀',
    shade(I, -10, 10),
    fn(I, -10, 10),
    [-2, 2].map((i) => dot([i * spacing, 1], '', red)),
  );
}
