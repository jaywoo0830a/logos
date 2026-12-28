// 단진자의 길이를 바꾸어도 추의 위치, 궤적, 각도 표시는 같은 기준을 따른다.
import { scene, quantity, segment, arc, annotate } from '@jaywoo0830a/logos';
import { pendulum } from '@jaywoo0830a/logos/physics';

function swing() {
  const system = pendulum().length(quantity(80, 'cm')).perMeter(4).angle('32°').radius(0.16);
  const O = system.anchor('pivot'),
    P = system.anchor('bob'),
    E = system.anchor('equilibrium');
  const Q = system.angle('-32°').anchor('bob');
  return scene()
    .size(640, 384)
    .equal()
    .view([-4, 4], [-4, 0.8])
    .add(
      segment([-0.8, 0], [0.8, 0]).stroke(3),
      segment(O, E).dash([5, 5]).color('#7a8b98'),
      segment(O, Q).dash([5, 5]).color('#7a8b98'),
      arc.circle(O, segment(O, P).length()).from(Q).to(P).color('#1268a5').dash([4, 4]),
      annotate.angle(E, O, P).arc({ radius: 0.85 }).label('θ'),
      system,
      Q.dot({ open: true }).size(7),
      E.dot().label('E', { dx: -4, dy: 22 }),
      annotate.text([1.07, -1.33]).label('L').font(18),
    );
}
export const figures = [['07-pendulum', swing, '수학 × 물리 · 단진자의 원호와 변위각']];
