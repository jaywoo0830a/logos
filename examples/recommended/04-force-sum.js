// 수치 계산과 도식에 같은 벡터를 사용한다. 끝점을 손으로 다시 계산할 필요가 없다.
import { scene, point, segment, annotate, quantity } from '@jaywoo0830a/logos';
import { force } from '@jaywoo0830a/logos/physics';

function forceSum() {
  const O = point(0, 0);
  const x = force.applied(O, quantity(3000, 'mN'), 0).perNewton(1).label('3 N').color('#1268a5');
  const y = force.applied(O, 0, 4).perNewton(1).label('4 N').color('#087763');
  const sum = force.resultant(x, y).perNewton(1);
  const R = sum.anchor('tip');
  const guide = (P) => segment(P, R).color('#92a6b6').dash([4, 5]);
  return scene()
    .size(640, 384)
    .equal()
    .view([-3.5, 6.5], [-1, 5])
    .add(
      guide(x.anchor('tip')),
      guide(y.anchor('tip')),
      annotate.angle(O, x.anchor('tip'), R).arc({ radius: 0.48 }).rightAngle(),
      x,
      y,
      sum.label(sum.magnitude + ' N'),
      O.dot().label('O', { dx: -17, dy: 17 }),
    );
}
export const figures = [['04-force-sum', forceSum, '수학 × 물리 · 직교하는 두 힘의 합성']];
