import { line, point, scene, segment } from '@jaywoo0830a/logos';
import { dot, edge, fn, red, teal } from '../_kit.js';

export const title = '역함수와 대칭축';
export const question = '2ˣ의 그래프에서 (1,2)가 역함수로 옮겨가는 위치와 대응점 간 거리를 구하라.';
export const solution = '역함수 log₂x는 y=x에 대한 반사다. (2,1)로 이동하며 두 점의 거리는 √2다.';

const A = point(1, 2),
  axis = line.through(point(0, 0), point(1, 1)),
  B = point.reflect(A).over(axis);
export const result = segment(A, B).length();

export default function draw() {
  return scene()
    .size(640, 384)
    .view([-1.5, 4.5], [-1.5, 4.5])
    .equal()
    .axes()
    .add(
      axis.dash([4, 4]),
      fn((x) => 2 ** x, -1.5, 2.15),
      fn(Math.log2, 0.36, 4.5, teal),
      edge(A, B, red),
      dot(A, 'A'),
      dot(B, 'B'),
    );
}
