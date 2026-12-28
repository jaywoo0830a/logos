import { curve } from '@jaywoo0830a/logos';
import { blue, dot, edge, note, page, red } from '../_kit.js';

export const title = '질량 분석기의 동위원소 분리';
export const question =
  '같은 전하와 같은 가속 전압으로 출발한 질량수 20과 22인 이온이 균일한 자기장에서 반원을 그린다. 가벼운 쪽 반지름이 10 cm일 때 검출 위치 차는?';
export const solution = 'qV=mv²/2와 qvB=mv²/r를 합하면 r∝√m이다. 지름의 차는 20(√1.1−1)≈0.976 cm다.';

const light = 10,
  heavy = light * Math.sqrt(22 / 20);
function orbit(r, color) {
  const radius = 0.36 * r;
  return curve
    .parametric((t) => [-3.8 + radius * (1 - Math.cos(t)), -1.9 + radius * Math.sin(t)])
    .on([0, Math.PI])
    .color(color)
    .stroke(2.5);
}
export const result = 2 * (heavy - light);

export default function draw() {
  return page(
    edge([-4.4, -1.9], [4.4, -1.9]),
    orbit(light, blue),
    orbit(heavy, red),
    dot([-3.8, -1.9], 'S'),
    note(0, 2.3, '²²Ne⁺', red),
    note(0, 1.25, '²⁰Ne⁺', blue),
  );
}
