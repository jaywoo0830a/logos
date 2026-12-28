import { scene, group, segment } from '@jaywoo0830a/logos';
import { block, pulley, overPulley } from '@jaywoo0830a/logos/physics';

function apparatus() {
  const wheel = pulley([0, 3]).radius(0.95);
  const left = block()
    .mass(2)
    .at([wheel.anchor('left').x, -0.1])
    .size(1.15, 1.1)
    .label('2 kg');
  const right = block()
    .mass(1)
    .at([wheel.anchor('right').x, 1])
    .size(1, 0.72)
    .label('1 kg');
  const rope = group(overPulley(wheel, left.anchor('top'), right.anchor('top')))
    .stroke(2.6)
    .color('#b0492d');
  return scene()
    .size(640, 384)
    .equal()
    .view([-5, 5], [-1.2, 4.8])
    .add(
      segment([-1.25, 4.5], [1.25, 4.5]).stroke(3),
      segment([0, 4.5], wheel.anchor('center')).stroke(2),
      wheel,
      rope,
      left,
      right,
    );
}
export const figures = [['06-pulley', apparatus, '역학 · 고정 도르래로 연결한 두 물체']];
