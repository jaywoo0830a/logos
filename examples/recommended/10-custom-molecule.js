// 사용자 정의 그래프. pairs는 비공유 전자쌍을 그릴 방향이다. 아래는 2D 연결 관계를 나타낸다.
import { scene, annotate } from '@jaywoo0830a/logos';
import { molecule } from '@jaywoo0830a/logos/chemistry';

function methanol() {
  const model = molecule({
    atoms: {
      C: { symbol: 'C', at: [-1, 0] },
      O: { symbol: 'O', at: [1, 0], pairs: ['65°', '115°'] },
      H1: { symbol: 'H', at: [-2.8, 0] },
      H2: { symbol: 'H', at: [-1, 1.7] },
      H3: { symbol: 'H', at: [-1, -1.7] },
      H4: { symbol: 'H', at: [2.6, -0.9] },
    },
    bonds: [
      ['C', 'H1'],
      ['C', 'H2'],
      ['C', 'H3'],
      ['C', 'O'],
      ['O', 'H4'],
    ],
  })
    .representation('lewis')
    .gap(0.37);
  return scene()
    .size(640, 384)
    .equal()
    .view([-4, 4], [-2.4, 2.4])
    .add(model, annotate.text([2.35, 1.55]).label('CH₃OH').font(19).color('#48617b'));
}
export const figures = [['10-custom-molecule', methanol, '화학 · 직접 정의한 메탄올 루이스 구조']];
