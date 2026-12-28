import { circle3, kit, quadrics } from '@jaywoo0830a/logos';
import { blue, red } from '../_kit.js';

export const title = '카메라 설정과 도형 분리하기';
export const question = '구의 위선과 경선을 유지한 채 시점만 바꾸려면?';
export const solution = '물체의 설정과 카메라 객체를 분리한다. 회전은 카메라의 azim과 elev에서 조절한다.';

const camera = { elev: 28, azim: -35, size: [640, 384] };
const globe = quadrics.ball(2).wire(18, 9).color(blue).stroke(1);

export default function draw() {
  return kit.plot3d(camera).add(globe, circle3(2).color(red).stroke(2.5));
}
