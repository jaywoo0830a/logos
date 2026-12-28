// 하나의 결합 그래프를 두 가지로 표현한다. 각 표시는 변환된 원자 위치를 참조한다.
import { scene, annotate, segment } from '@jaywoo0830a/logos';
import { molecule } from '@jaywoo0830a/logos/chemistry';

function water() {
  const model = molecule('H2O').gap(0.38);
  const left = model.translate(-2.5, 0.55);
  const right = model.representation('lewis').translate(2.5, 0.55);
  const angle = annotate
    .angle(left.anchor('H1'), left.anchor('O'), left.anchor('H2'))
    .arc({ radius: 0.76 })
    .label('104.5°')
    .color('#1268a5');
  return scene()
    .size(640, 384)
    .equal()
    .view([-5, 5], [-3, 3])
    .add(
      left,
      angle,
      right,
      segment([0, -1.9], [0, 1.9]).stroke(1).color('#d2dce3'),
      annotate.text([-2.5, -1.7]).label('Structural').anchor('middle').font(17),
      annotate.text([2.5, -1.7]).label('Lewis').anchor('middle').font(17),
    );
}
export const figures = [['08-water', water, '화학 · 물의 결합각과 비공유 전자쌍']];
