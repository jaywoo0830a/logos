import { curve3, kit, point } from '@jaywoo0830a/logos';
import { blue, gray, teal } from '../_kit.js';

export const title = '메테인의 사면체 결합각';
export const question =
  '메테인의 탄소를 원점, 수소를 (1,1,1),(1,−1,−1),(−1,1,−1),(−1,−1,1)에 둔다. C–H 길이와 H–C–H 각을 구하라.';
export const solution =
  '각 결합의 길이는 √3이다. 두 방향의 내적은 −1이므로 cos θ=−1/3, θ≈109.47°다. 2D 구조식의 직각과 다르다.';

const V = [
  [1, 1, 1],
  [1, -1, -1],
  [-1, 1, -1],
  [-1, -1, 1],
];
const cosine = V[0].reduce((sum, x, i) => sum + x * V[1][i], 0) / 3;
const C = point(0, 0, 0),
  H = V.map((p) => point(p));
export const result = (Math.acos(cosine) * 180) / Math.PI;

export default function draw() {
  return kit.plot3d({ size: [640, 384], elev: 19, azim: -27 }).add(
    C.dot().size(7).label('C', { dx: -3, dy: -15 }),
    H.map((p, i) =>
      p
        .dot()
        .label('H', i === 1 ? { dx: -19, dy: 3 } : i === 2 ? { dx: 14, dy: 6 } : undefined)
        .color(teal),
    ),
    H.map((p) => curve3.through([C, p]).color(blue).stroke(2.5)),
    H.flatMap((p, i) => H.slice(i + 1).map((q) => curve3.through([p, q]).dash([3, 5]).color(gray))),
  );
}
