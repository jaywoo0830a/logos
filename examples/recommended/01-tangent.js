// 접점을 이동해도 반지름과 접선이 수직이 되도록 같은 P에서 구성한다.
import { scene, point, circle, line, segment, annotate } from '@jaywoo0830a/logos/math';

function tangent() {
  const O = point(0, 0);
  const P = point.polar(2, '36°');
  const disk = circle.center(O).through(P);
  const tangent = line.tangent(disk).at(P);
  const [dx, dy] = tangent.pointDir().d;
  const Q = point(P.x + dx, P.y + dy);
  return scene()
    .size(640, 384)
    .equal()
    .view([-4, 4], [-2.4, 2.4])
    .add(
      disk.fill('#eef6fa').color('#246790').stroke(2),
      tangent.color('#bc4428').stroke(2.2).label('ℓ', { dx: 14, dy: -6 }).font(18),
      segment(O, P).color('#203951').stroke(2),
      annotate.angle(O, P, Q).arc({ radius: 0.38 }).rightAngle(),
      annotate.text([0.82, 0.4]).label('r').font(18),
      O.dot().label('O', { dx: -18, dy: 18 }),
      P.dot().label('P', { dx: 10, dy: -8 }),
    );
}
export const figures = [['01-tangent', tangent, '수학 · 접선과 반지름']];
