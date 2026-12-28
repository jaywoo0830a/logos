// 정지한 경사면에서 아래로 미끄러지는 물체. 힘의 단위는 N, 화살표 길이는 도면 좌표.
import { scene, point, quantity, annotate, segment } from '@jaywoo0830a/logos';
import { inclinedPlane, block, force, freeBody } from '@jaywoo0830a/logos/physics';

function incline() {
  const plane = inclinedPlane().at([0, 0]).angle('30°').length(8);
  const body = block().mass(quantity(1500, 'g')).size(1.28, 1).on(plane, 0.51);
  const weight = force.gravity(body);
  const normal = force.normal(body);
  const friction = force.friction(body, { mu: 0.48, motion: 'backward' });
  const c = body.anchor('center');
  return scene()
    .size(640, 384)
    .equal()
    .view([-1.5, 8.5], [-0.75, 5.25])
    .add(
      plane,
      body,
      annotate
        .angle(plane.anchor('foot'), plane.anchor('start'), plane.anchor('end'))
        .arc({ radius: 1.15 })
        .label('30°'),
      segment(c, point(c.x, c.y + 1.9))
        .dash([4, 4])
        .color('#879caa'),
      freeBody(body, [weight, normal, friction], { perNewton: 0.14 }),
    );
}
export const figures = [['03-incline', incline, '역학 · 경사면을 내려가는 물체에 작용하는 힘']];
