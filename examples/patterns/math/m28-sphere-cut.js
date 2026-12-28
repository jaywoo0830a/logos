import { circle3, curve3, kit, point, sphere } from '@jaywoo0830a/logos';
import { gray, red, seq } from '../_kit.js';

export const title = '구의 평행 단면';
export const question = '반지름 2인 구를 z=1로 자른다. 단면적과 윗부분 구면의 넓이를 구하라.';
export const solution = '단면 반지름은 √3이므로 넓이는 3π다. 높이 1인 구면 모자의 넓이는 2πRh=4π다.';

const R = 2,
  h = 1,
  r = Math.sqrt(R * R - h * h),
  O = point(0, 0, 0);
const meridian = (a) =>
  curve3
    .parametric((t) => [R * Math.cos(t) * Math.cos(a), R * Math.cos(t) * Math.sin(a), R * Math.sin(t)])
    .on([0, 2 * Math.PI])
    .color(gray);
export const result = Math.PI * r * r;

export default function draw() {
  return kit.plot3d({ size: [640, 384], elev: 24, azim: -45 }).add(
    sphere.center(O).radius(R).rings(4).color(gray),
    seq(5, (i) => meridian((i * Math.PI) / 5)),
    circle3(r, h, O.coords).stroke(3).color(red),
    O.dot().label('O', { dx: 5, dy: 9 }),
  );
}
