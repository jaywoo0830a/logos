import { edge, guide, ink, note, page, red } from '../_kit.js';

export const title = '분자식이 같은 두 물질';
export const question = 'C₂H₆O의 연결 방식 두 가지를 그리고 순수한 물질에서 O–H 수소 결합을 만들 수 있는 쪽을 찾아라.';
export const solution =
  '에탄올은 O–H가 있어 수소 결합을 주고받는다. 다이메틸 에터는 비공유 전자쌍이 있지만 O–H를 갖지 않는다. CH₃, CH₂는 축약 표기다.';

const ethanol = ['CH₃', 'CH₂', 'O', 'H'],
  ether = ['CH₃', 'O', 'CH₃'];
const hasOH = (groups) =>
  groups.some((symbol, i) => symbol === 'O' && (groups[i - 1] === 'H' || groups[i + 1] === 'H'));
function chain(labels, y) {
  const gap = 2;
  return labels.map((s, i) => {
    const x = (i - (labels.length - 1) / 2) * gap;
    return [note(x, y, s, s === 'O' ? red : ink, 22), i ? edge([x - gap + 0.53, y], [x - 0.53, y]) : []];
  });
}
export const result = [ethanol, ether].filter(hasOH).length;

export default function draw() {
  return page(chain(ethanol, 1.1), guide([-4, 0], [4, 0]), chain(ether, -1.1));
}
