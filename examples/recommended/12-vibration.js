// 한 평형 길이에서 같은 양만큼 늘어난 두 C–O 결합을 용수철로 근사한다.
// 좌우 산소에 작용하는 복원력의 상대 크기와 방향만 나타낸다.
import { scene, group, segment, annotate } from '@jaywoo0830a/logos';
import { molecule } from '@jaywoo0830a/logos/chemistry';
import { spring, force } from '@jaywoo0830a/logos/physics';

function vibration() {
  const model = molecule('CO2').translate(0, 1.45);
  const center = model.anchor('C');
  const figure = scene().size(640, 384).equal().view([-5, 5], [-3, 3]).add(model);
  const parts = [annotate.text([center.x, -0.8]).label('C').font(23).bold().offset(0, 8).anchor('middle')];
  for (const id of ['O1', 'O2']) {
    const p = model.anchor(id);
    const sign = Math.sign(p.x - center.x);
    const dx = sign * 0.75;
    const x = p.x + dx;
    parts.push(
      segment([p.x, 1.05], [p.x, -1.4]).dash([4, 5]).color('#94a7b3'),
      spring([center.x + sign * 0.35, -0.8], [x - sign * 0.35, -0.8])
        .turns(6)
        .width(0.36)
        .color('#385571'),
      annotate.text([x, -0.8]).label('O').font(23).bold().offset(0, 8).anchor('middle').color('#bb392b'),
      force.applied([x, -1.65], -dx, 0).perNewton(1.8).color('#1268a5').label('F'),
    );
  }
  return figure.add(group(parts));
}
export const figures = [['12-vibration', vibration, '수학 × 물리 × 화학 · 이산화탄소의 대칭 신축과 복원력']];
