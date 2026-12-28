import { arrow, blue, box, note, page, red, sky, teal } from '../_kit.js';

export const title = '흐르는 강을 직각으로 건너기';
export const question =
  '폭 120 m인 강에서 유속은 오른쪽 3 m/s, 배의 물에 대한 속력은 5 m/s다. 정면에 도착할 조향각과 시간은?';
export const solution =
  '상류로 3 m/s 성분을 내야 한다. 정면 기준 arcsin(3/5)≈36.87°이고 건너는 속력이 4 m/s라 30 s 걸린다.';

const current = 3,
  speed = 5,
  across = Math.sqrt(speed ** 2 - current ** 2),
  O = [1, -2],
  A = [1 - current, -2 + across],
  B = [1, 2];
export const result = 120 / across;

export default function draw() {
  return page(
    box(-4, -2, 8, 4, sky, blue),
    arrow(O, A, blue),
    arrow(A, B, teal),
    arrow(O, B, red),
    note(-1, 0.1, '5'),
    note(-0.5, 2.35, '3'),
    note(1.4, 0, '4'),
  );
}
