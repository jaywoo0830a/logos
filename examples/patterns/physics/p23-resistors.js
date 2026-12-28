import { box, edge, ink, note, page, path, red } from '../_kit.js';

export const title = '직렬·병렬 혼합 회로';
export const question = '12 V 전원에 2 Ω 저항과 3 Ω, 6 Ω의 병렬 묶음이 직렬로 연결된다. 전체 전류와 각 분기 전류는?';
export const solution = '병렬 합성은 2 Ω, 전체는 4 Ω이다. 전체 3 A, 분기 전압 6 V이므로 3 Ω에 2 A, 6 Ω에 1 A가 흐른다.';

const parallel = 1 / (1 / 3 + 1 / 6),
  total = 12 / (2 + parallel);
const R = (x, y, r) => [box(x - 0.55, y - 0.26, 1.1, 0.52), note(x, y, r + ' Ω')];
export const result = total;

export default function draw() {
  return page(
    path(
      [
        [-3.6, 0.2],
        [-3.6, 1.5],
        [-2.55, 1.5],
      ],
      ink,
    ),
    R(-2, 1.5, 2),
    edge([-1.45, 1.5], [0.95, 1.5]),
    edge([-0.4, 1.5], [-0.4, 0]),
    edge([-0.4, 0], [0.95, 0]),
    [0, 1.5].map((y) => [R(1.5, y, y ? 3 : 6), edge([2.05, y], [3.5, y])]),
    path(
      [
        [3.5, 1.5],
        [3.5, -1.8],
        [-3.6, -1.8],
        [-3.6, -0.2],
      ],
      ink,
    ),
    edge([-4.1, 0.2], [-3.1, 0.2]),
    edge([-3.9, -0.2], [-3.3, -0.2]),
    note(-2.7, -0.55, '12 V', red),
  );
}
