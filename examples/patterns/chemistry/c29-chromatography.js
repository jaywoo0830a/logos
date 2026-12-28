import { blue, box, disk, edge, gray, guide, note, page, red } from '../_kit.js';

export const title = '크로마토그래피의 이동률';
export const question =
  '용매 전선은 8 cm, 두 성분은 2 cm와 6 cm 이동했다. 각 Rf와 용매가 12 cm 이동할 때 예상 위치를 구하라.';
export const solution = 'Rf는 원점에서 잰 거리의 비다. 0.25와 0.75이므로 같은 조건이면 3 cm와 9 cm로 예상한다.';

const front = 8,
  y = (d) => -2 + d * 0.5;
export const result = (6 / front) * 12;

export default function draw() {
  return page(
    box(-2, -2.5, 4, 5, 'white', gray),
    guide([-2, 2], [2, 2]),
    edge([-2, -2], [2, -2]),
    disk([0, y(2)], 0.19, blue, blue),
    disk([0, y(6)], 0.19, red, red),
    [0, 2, 6, 8].map((d) => note(2.7, y(d), d + ' cm')),
    note(0, 2.24, 'front', gray, 14),
  );
}
