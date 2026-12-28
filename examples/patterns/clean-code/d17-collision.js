import { dot, guide, page, red, teal } from '../_kit.js';

export const title = '점 라벨의 충돌을 줄이기';
export const question = '가까운 두 점에 긴 이름을 붙이려면?';
export const solution = '점의 좌표는 유지하고 화면 오프셋을 반대 방향으로 준다. 추가 충돌에는 자동 배치를 켠다.';

const A = [-0.15, 0],
  B = [0.15, 0];

export default function draw() {
  return page(
    guide([-4, 0], [4, 0]),
    dot(A, 'sample A', teal, -72, -14),
    dot(B, 'sample B', red, 9, 24),
    guide(A, [-1, 1.25]),
    guide(B, [1, 1.25]),
    dot([-1, 1.25], 'A′', teal),
    dot([1, 1.25], 'B′', red),
  ).layout('auto');
}
