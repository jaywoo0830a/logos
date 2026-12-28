import { point, polygon, scene } from '@jaywoo0830a/logos';
import { dot, mint } from '../_kit.js';

export const title = '경계에서 여백 계산하기';
export const question = '세 점을 이동해도 삼각형과 점 이름이 잘리지 않게 하라.';
export const solution = '각 축의 최솟값과 최댓값을 구하고 사방에 같은 길이의 여백을 준다.';

const vertices = [point(10, 5), point(17, 5), point(14, 9)];
function rangeFor(key) {
  const v = vertices.map((p) => p[key]);
  return [Math.min(...v) - 0.8, Math.max(...v) + 0.8];
}

export default function draw() {
  return scene()
    .size(640, 384)
    .equal()
    .view(rangeFor('x'), rangeFor('y'))
    .add(
      polygon(...vertices).fill(mint),
      vertices.map((p, i) => dot(p, 'ABC'[i])),
    );
}
