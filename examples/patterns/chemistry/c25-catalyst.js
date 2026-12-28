import { chart, dot, fn, guide, teal } from '../_kit.js';

export const title = '촉매가 바꾸는 장벽';
export const question =
  '반응물, 무촉매 전이 상태, 촉매 경로 최고점, 생성물의 에너지가 20,100,65,5 kJ/mol이다. 두 활성화 에너지와 반응열은?';
export const solution =
  '정방향 장벽은 각각 80과 45 kJ/mol이고 반응열은 모두 −15 kJ/mol이다. 촉매는 출발과 끝 상태를 바꾸지 않는다.';

const profile = (peak) => (x) =>
  x < 0.5 ? 20 + (peak - 20) * Math.sin(Math.PI * x) ** 2 : 5 + (peak - 5) * Math.sin(Math.PI * x) ** 2;
export const result = profile(65)(1) - profile(65)(0);

export default function draw() {
  return chart(
    [0, 1],
    [0, 120],
    'Reaction coordinate',
    'kJ/mol',
    fn(profile(100), 0, 1),
    fn(profile(65), 0, 1, teal),
    dot([0.5, 100], '100'),
    dot([0.5, 65], '65', teal),
    guide([0, 20], [1, 20]),
  );
}
