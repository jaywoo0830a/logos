import { point, polygon } from '@jaywoo0830a/logos';
import { disk, dot, edge, gray, page, red, seq, sky, teal } from '../_kit.js';

export const title = '정다각형의 대각선';
export const question = '반지름 2인 원에 내접하는 정팔각형에서 한 꼭짓점에서 그을 수 있는 대각선 수와 가장 긴 길이는?';
export const solution = '자기 자신과 이웃 둘을 제외해 5개다. 맞은편 꼭짓점까지가 지름이므로 최장은 4다.';

const V = seq(8, (i) => point.polar(2, (i * Math.PI) / 4));
export const result = V.slice(2, -1).length;

export default function draw() {
  return page(
    disk([0, 0], 2, 'white', gray),
    polygon(...V).fill(sky),
    V.slice(2, -1).map((p) => edge(V[0], p, teal)),
    edge(V[0], V[4], red, 3),
    V.map((p) => dot(p)),
  );
}
