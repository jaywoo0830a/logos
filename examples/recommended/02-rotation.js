// 같은 로컬 좌표로 두 번 그린다. B의 이동을 추적하는 선은 그룹 밖에서 연결한다.
import { scene, group, point, triangle, segment, arc, annotate } from '@jaywoo0830a/logos';

function rotation() {
  const O = point(0, 0),
    A = point(2.6, 0),
    B = point(2.6, 1.1);
  const shape = group(triangle(O, A, B).fill('#ddecf8').stroke(2).color('#1268a5')).withAnchor('tip', B);
  const image = shape.rotate('90°').color('#087763').fill('#d6eee8');
  const start = shape.anchor('tip'),
    end = image.anchor('tip');
  return scene()
    .size(640, 384)
    .equal()
    .view([-3.3, 4.7], [-0.9, 3.9])
    .add(
      shape,
      image,
      arc.circle(O, Math.hypot(B.x, B.y)).from(start).to(end).dash([5, 4]).color('#8c9daa'),
      annotate.angle(start, O, end).arc({ radius: 0.75 }).label('90°'),
      segment(start, end).dash([3, 5]).color('#8c9daa'),
      O.dot().label('O', { dx: -17, dy: 17 }),
      start.dot().label('B').color('#1268a5'),
      end.dot().label('B′', { dx: -24, dy: -8 }).color('#087763'),
    );
}
export const figures = [['02-rotation', rotation, '수학 · 원점 중심의 90° 회전']];
