import { segment } from '@jaywoo0830a/logos';
import { blue, dot, edge, note, page, red, teal } from '../_kit.js';

export const title = '내분비를 매개변수로 두기';
export const question = '선분을 2 대 3으로 나누고 전체 길이가 변해도 비를 유지하라.';
export const solution = 'A에서 B로 2/5만큼 보간한다. 색상 경계와 내분점은 동일한 좌표를 참조한다.';

const A = [-4, 0],
  B = [4, 0],
  ratio = 2 / 5;
const P = A.map((v, i) => v + ratio * (B[i] - v));
export const result = segment(A, P).length() / segment(P, B).length();

export default function draw() {
  return page(
    edge(A, P, teal, 4),
    edge(P, B, blue, 4),
    dot(P, 'P', red),
    dot(A, 'A'),
    dot(B, 'B'),
    note(-2.4, -0.5, '2'),
    note(1.6, -0.5, '3'),
  );
}
