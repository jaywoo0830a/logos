// O에서 두 H로 향하는 단위벡터와 그 합. 전기 쌍극자 모멘트가 아닌 기하 벡터다.
import { scene, point, segment, annotate } from '@jaywoo0830a/logos';
import { molecule } from '@jaywoo0830a/logos/chemistry';

function bisector() {
  const water = molecule('H2O').translate(-2.45, 0.7);
  const oxygen = water.anchor('O');
  const origin = point(2.45, 0.7);
  function endpoint(id) {
    const h = water.anchor(id);
    const r = segment(oxygen, h).length();
    // 그림의 한 단위벡터 길이는 2로 정한다.
    return point(origin.x + (2 * (h.x - oxygen.x)) / r, origin.y + (2 * (h.y - oxygen.y)) / r);
  }
  const A = endpoint('H1'),
    B = endpoint('H2');
  const S = point(A.x + B.x - origin.x, A.y + B.y - origin.y);
  return scene()
    .size(640, 384)
    .equal()
    .view([-5, 5], [-3, 3])
    .add(
      water,
      segment([0, -2.2], [0, 2.2]).color('#d2dce3').stroke(1),
      segment(A, S).color('#8196a7').dash([4, 4]),
      segment(B, S).color('#8196a7').dash([4, 4]),
      annotate.arrow(origin, A).color('#1268a5').stroke(2),
      annotate.arrow(origin, B).color('#1268a5').stroke(2),
      annotate.arrow(origin, S).color('#ba4628').stroke(2.3),
      annotate.text(S).label('u + v').anchor('middle').offset(0, 24).font(17).color('#ba4628'),
      A.label('u', { dx: -20, dy: 4 }).color('#1268a5'),
      B.label('v', { dx: 10, dy: 4 }).color('#1268a5'),
      origin.dot(),
      annotate.text([-2.45, -1.4]).label('H₂O').anchor('middle').font(18),
    );
}
export const figures = [['11-bond-vectors', bisector, '수학 × 화학 · 결합 방향 벡터의 합과 각의 이등분선']];
