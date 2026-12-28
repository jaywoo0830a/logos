// 위치 두 개를 같은 함수로 조립한다. 추를 옮기면 용수철의 오른쪽 끝도 따라간다.
import { scene, group, segment, annotate, quantity } from '@jaywoo0830a/logos';
import { block, spring, force } from '@jaywoo0830a/logos/physics';

function apparatus(x) {
  const body = block().at([x, 0]).size(1.25, 0.9).label('m');
  const wall = group(segment([0, -0.45], [0, 1]).stroke(3)).withAnchor('hook', [0, 0]);
  const coil = spring(wall.anchor('hook'), body.anchor('left')).turns(9).color('#1268a5');
  return group(wall, coil, body, segment([0, -0.45], [7.5, -0.45]).color('#788f9f')).withAnchor(
    'center',
    body.anchor('center'),
  );
}
function extension() {
  const rest = apparatus(4).translate(0, 2.2);
  const pulled = apparatus(6);
  const A = rest.anchor('center'),
    B = pulled.anchor('center');
  // 도면 1칸은 5 cm. 실제 변위로 복원력을 계산하고 별도 축척으로 표시한다.
  const restoring = force
    .hooke([B.x, 0.83], {
      stiffness: quantity(20, 'N/m'),
      extension: quantity((B.x - A.x) * 5, 'cm'),
    })
    .perNewton(1);
  return scene()
    .size(640, 384)
    .equal()
    .view([-1.25, 8.75], [-2, 4])
    .add(
      rest,
      pulled,
      restoring.label(restoring.magnitude + ' N', { dx: -10, dy: -9 }),
      segment([A.x, A.y - 0.45], [A.x, -1.1])
        .dash([4, 4])
        .color('#829aaa'),
      segment([B.x, -0.45], [B.x, -1.1]).dash([4, 4]).color('#829aaa'),
      annotate.arrow([A.x, -1.1], [B.x, -1.1]).color('#bb392b').label('Δx'),
    );
}
export const figures = [['05-spring', extension, '역학 · 용수철의 평형 위치와 변위']];
