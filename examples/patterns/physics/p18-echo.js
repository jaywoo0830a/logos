import { arrow, blue, dot, edge, ink, note, page, teal } from '../_kit.js';

export const title = '두 반사면 사이의 거리';
export const question =
  '두 벽 사이에서 낸 소리의 첫 반사음이 양쪽에서 각각 0.2 s, 0.5 s 뒤에 들렸다. 음속 340 m/s일 때 벽 간격은?';
export const solution = '왕복 시간이므로 각 벽까지 34 m, 85 m다. 두 거리를 더하면 119 m다.';

const v = 340,
  a = (v * 0.2) / 2,
  b = (v * 0.5) / 2,
  s = 8 / (a + b),
  x = -4 + s * a;
export const result = a + b;

export default function draw() {
  return page(
    edge([-4, -2], [-4, 2], ink, 5),
    edge([4, -2], [4, 2], ink, 5),
    dot([x, 0], 'S'),
    [-4, 4].map((wall, i) => [
      arrow([x, 0.4], [wall, 0.4], blue),
      arrow([wall, -0.4], [x, -0.4], teal),
      note((wall + x) / 2, 1, i ? '0.5 s' : '0.2 s'),
    ]),
  );
}
