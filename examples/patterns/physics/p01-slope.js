import { block, force, freeBody, inclinedPlane } from '@jaywoo0830a/logos/physics';
import { note, page } from '../_kit.js';

export const title = '경사면에서의 가속도와 도달 시간';
export const question =
  '2 kg 블록이 30° 경사면을 정지 상태에서 출발해 4 m 미끄러진다. μₖ=0.2, g=10 m/s²일 때 가속도와 시간을 구하라.';
export const solution =
  '수직항력은 10√3 N이다. 아래쪽으로 a=5−√3≈3.268 m/s²이며 t=√(8/a)≈1.565 s다. 정지 마찰은 무시한다.';

const ramp = inclinedPlane().at([-3.5, -1.9]).angle('30°').length(7.5),
  body = block().size(0.85, 0.75).on(ramp, 0.54).mass(2);
const forces = [
  force.gravity(body, { g: 10 }).label('mg', { dx: 24, dy: -4 }),
  force.normal(body, { g: 10 }),
  force.friction(body, { g: 10, mu: 0.2, motion: 'backward' }).label('f', { dx: 27, dy: -19 }),
];
const a = force.resultant(...forces).magnitude / 2;
export const result = Math.sqrt(8 / a);

export default function draw() {
  return page(ramp, body, freeBody(body, forces, { perNewton: 0.09 }), note(-1.9, -1.6, '30°'));
}
