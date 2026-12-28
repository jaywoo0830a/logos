import { molecule } from '@jaywoo0830a/logos/chemistry';
import { guide, note, page, teal } from '../_kit.js';

export const title = '물 분자 사이의 상호작용';
export const question = '물 두 분자에서 공유 결합 수와 그림에 표시된 분자 간 수소 결합 수를 구분하라.';
export const solution =
  '각 물 분자의 O–H 두 개씩 네 개가 공유 결합이다. 점선 하나가 수소 결합이다. O–H와 H···O가 한 직선에 놓이도록 배치했다.';

const donor = molecule('H2O').rotate('37.75°').translate(-2.5, 0.5),
  acceptor = molecule('H2O').rotate('55°').translate(2.4, 0.5);
const H = donor.anchor('H2'),
  O = acceptor.anchor('O');
const hydrogens = (water) => Object.keys(water.anchors()).filter((id) => id.startsWith('H'));
export const result = hydrogens(donor).length + hydrogens(acceptor).length;

export default function draw() {
  return page(donor, acceptor, guide([H.x + 0.32, H.y], [O.x - 0.32, O.y], teal), note(0.8, 1.25, 'H ··· O', teal));
}
