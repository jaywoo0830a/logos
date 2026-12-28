import { group, point, polygon } from '@jaywoo0830a/logos';
import { blue, note, page, red, sky } from '../_kit.js';

export const title = '원본을 보존한 강조 표시';
export const question = '같은 정육각형을 평상시와 강조 상태로 나란히 보여라.';
export const solution = '기본 도형을 한 번 만든 다음 불변 체인으로 강조본만 바꾼다.';

const base = group(polygon.regular(point(0, 0), 6, 1.55))
  .color(blue)
  .fill(sky);
const selected = base.color(red).fill('#ffe9d8').stroke(3);

export default function draw() {
  return page(
    base.translate(-2.25, 0),
    selected.translate(2.25, 0),
    note(-2.25, -2, 'base'),
    note(2.25, -2, 'selected', red),
  );
}
