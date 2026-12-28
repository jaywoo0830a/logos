import { Component } from '@jaywoo0830a/logos';
import { dot, edge, page, red, teal } from '../_kit.js';

export const title = '새 부품을 Component로 만들기';
export const question = '가운데 점이 있는 막대를 임의 방향으로 조립하려면?';
export const solution = 'parts와 anchors를 로컬 좌표로 작성한다. 끝점은 연결할 때만 월드 좌표로 읽는다.';

class Rod extends Component {
  constructor() {
    super('rod');
  }
  anchors() {
    return { end: [3, 0] };
  }
  parts() {
    return [edge([0, 0], [3, 0], teal, 5), dot([1.5, 0]), dot([3, 0], '', red)];
  }
}
const first = new Rod().rotate('30°').translate(-2.6, -1);
const joint = first.anchor('end');

export default function draw() {
  return page(first, new Rod().rotate('-20°').translate(joint.x, joint.y), dot([-2.6, -1], 'A'));
}
