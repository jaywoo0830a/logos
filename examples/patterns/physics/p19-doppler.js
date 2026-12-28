import { arrow, blue, disk, dot, note, page, red, seq, teal } from '../_kit.js';

export const title = '움직이는 파원과 파면 간격';
export const question =
  '음속 340 m/s, 파원 속력 34 m/s, 진동수 500 Hz다. 진행 방향 앞뒤의 파장과 정지 관찰자의 수신 진동수는?';
export const solution =
  '앞뒤 파장은 각각 (340∓34)/500으로 0.612 m와 0.748 m다. 340을 각각 나눠 555.6 Hz와 454.5 Hz를 얻는다.';

const v = 340,
  u = 34,
  f = 500;
export const result = (v * f) / (v - u);

export default function draw() {
  return page(
    seq(6, (i) => disk([(-0.4 * i * u) / v, 0], 0.4 * (i + 1), 'none', i % 2 ? teal : blue)),
    dot([0.04, 0], 'S', red),
    arrow([2.6, 0], [4, 0]),
    note(3.3, 0.4, 'u'),
  );
}
