import { point } from '@jaywoo0830a/logos';
import { arrow, box, guide, note, page, teal } from '../_kit.js';

export const title = '굴절과 임계각';
export const question =
  '공기에서 굴절률 1.5인 유리로 법선 기준 45°로 입사한다. 굴절각과 유리에서 공기로 향할 때의 임계각은?';
export const solution =
  '스넬 법칙으로 굴절각은 arcsin(sin45°/1.5)≈28.13°다. 반대 방향의 임계각은 arcsin(1/1.5)≈41.81°다.';

const n = 1.5,
  a = Math.PI / 4,
  b = Math.asin(Math.sin(a) / n),
  O = point(0, 0);
export const result = (b * 180) / Math.PI;

export default function draw() {
  return page(
    box(-4.7, -2.75, 9.4, 2.75),
    guide([0, -2.7], [0, 2.7]),
    arrow([-2.4, 2.4], O),
    arrow(O, [2.7 * Math.sin(b), -2.7 * Math.cos(b)], teal),
    note(-0.42, 1.5, '45°'),
    note(0.42, -1.8, '28°'),
    note(3, -2, 'n = 1.5'),
    note(3, 2, 'n = 1'),
  );
}
