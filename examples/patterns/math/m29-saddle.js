import { curve3, kit, point, surface } from '@jaywoo0830a/logos';
import { red, teal } from '../_kit.js';

export const title = '안장면의 단면 두 개';
export const question = 'z=x²−y²에서 원점이 극값인지 두 좌표평면의 단면으로 판정하라. (1,0)과 (0,1)에서 높이 차는?';
export const solution = 'y=0에서는 위로, x=0에서는 아래로 열린다. 원점은 안장점이고 높이는 1과 −1로 차가 2다.';

const f = (x, y) => x * x - y * y;
export const result = f(1, 0) - f(0, 1);

export default function draw() {
  return kit.plot3d({ size: [640, 384], elev: 23, azim: -53 }).add(
    surface.z(f).on([-1, 1], [-1, 1]).cmap('coolwarm').mesh(14, 14),
    curve3
      .parametric((t) => [t, 0, f(t, 0)])
      .on([-1, 1])
      .color(red)
      .stroke(3),
    curve3
      .parametric((t) => [0, t, f(0, t)])
      .on([-1, 1])
      .color(teal)
      .stroke(3),
    point(1, 0, 1).dot().label('A'),
    point(0, 1, -1).dot().label('B'),
  );
}
