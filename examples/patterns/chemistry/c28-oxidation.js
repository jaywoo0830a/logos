import { arrow, blue, ink, note, page, red, teal } from '../_kit.js';

export const title = '산화수와 전자 수지';
export const question =
  'Fe²⁺와 Ce⁴⁺가 각각 Fe³⁺, Ce³⁺가 된다. 0.25 mol의 Ce⁴⁺를 환원할 때 필요한 Fe²⁺와 이동 전자의 양은?';
export const solution =
  '철은 전자 하나를 잃고 세륨은 하나를 얻는다. 1 대 1로 반응하므로 철 이온과 전자 모두 0.25 mol이다.';

const amount = 0.25,
  change = 3 - 2;
export const result = amount * change;

export default function draw() {
  return page(
    [
      ['Fe²⁺', 'Fe³⁺', 1.45],
      ['Ce⁴⁺', 'Ce³⁺', -1.45],
    ].map(([a, b, y]) => [note(-3, y, a, blue, 22), arrow([-2.3, y], [2.3, y], ink), note(3, y, b, teal, 22)]),
    arrow([0, 1.3], [0, -1.3]),
    note(0.5, 0, 'e⁻', red),
  );
}
