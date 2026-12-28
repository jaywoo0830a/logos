import { arrow, blue, edge, note, page, red, teal } from '../_kit.js';

export const title = '헤스 법칙의 우회 경로';
export const question = 'A→B의 엔탈피 변화는 −45, B→C는 +12 kJ/mol이다. A→C 및 역반응의 변화량은?';
export const solution = '경로를 더하면 −45+12=−33 kJ/mol이다. 출발과 도착을 뒤집으면 부호가 바뀌어 +33 kJ/mol이다.';

const first = -45,
  second = 12,
  y = (h) => 2 + h * 0.085;
export const result = first + second;

export default function draw() {
  return page(
    edge([-4, 2], [-2, 2]),
    edge([-0.9, y(first)], [0.9, y(first)]),
    edge([2, y(first + second)], [4, y(first + second)]),
    arrow([-2, 2], [-0.8, y(first)], blue),
    arrow([0.8, y(first)], [2, y(first + second)], teal),
    arrow([-1.9, 2.3], [2.7, y(first + second) + 0.2]),
    note(-3, 2.35, 'A'),
    note(0, -2.2, 'B'),
    note(3, -1.25, 'C'),
    note(-2, 0.1, '−45'),
    note(1.9, -1.8, '+12'),
    note(0.8, 1.65, 'ΔH', red),
  );
}
