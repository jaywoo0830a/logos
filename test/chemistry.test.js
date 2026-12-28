import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scene, segment } from '@jaywoo0830a/logos';
import { molecule } from '@jaywoo0830a/logos/chemistry';

test('물의 결합각과 두 전자쌍은 회전과 평행이동 후에도 보존된다', () => {
  const water = molecule('H2O').rotate('37°').scale(1.8).translate(12, -4);
  const a = water.anchor('H1'),
    b = water.anchor('O'),
    c = water.anchor('H2');
  const cosine =
    ((a.x - b.x) * (c.x - b.x) + (a.y - b.y) * (c.y - b.y)) / (segment(a, b).length() * segment(c, b).length());
  assert.ok(Math.abs((Math.acos(cosine) * 180) / Math.PI - 104.5) < 1e-9);
  const lewis = water.representation('lewis').as('water');
  assert.equal(lewis.conf.name, 'water');
  assert.equal(water.toIR().filter((n) => n.kind === 'point').length, 0);
  assert.equal(lewis.toIR().filter((n) => n.kind === 'point').length, 4);
  assert.ok(scene().add(water).compile().o.equal);
});
test('루이스 구조에서 결합선과 점으로 표현한 원자가전자 수', () => {
  for (const [formula, atoms, order, pairs] of [
    ['H2', 2, 1, 0],
    ['N2', 2, 3, 2],
    ['CO2', 3, 4, 4],
    ['CH4', 5, 4, 0],
    ['H2O', 3, 2, 2],
  ]) {
    const nodes = molecule(formula).representation('lewis').toIR();
    const count = (kind) => nodes.filter((n) => n.kind === kind).length;
    assert.equal(count('text'), atoms, formula);
    assert.equal(count('path'), order, formula);
    assert.equal(count('point'), pairs * 2, formula);
  }
});
test('사용자 결합 그래프는 호출자의 배열과 분리되며 잘못된 참조와 중복 결합을 거부한다', () => {
  const atoms = { H: { symbol: 'H', at: [0, 0] }, Cl: { symbol: 'Cl', at: [2, 0], pairs: ['90°', '180°', '270°'] } };
  const draw = (bonds) => molecule({ atoms, bonds });
  const m = draw([['H', 'Cl']]);
  assert.throws(() => draw([['H', 'H']]), /Invalid bond/);
  assert.throws(() => draw([['H', 'O']]), /Invalid bond/);
  assert.throws(() => draw([['H', 'Cl', 4]]), /Invalid bond/);
  assert.throws(
    () =>
      draw([
        ['H', 'Cl'],
        ['Cl', 'H'],
      ]),
    /Duplicate/,
  );
  assert.throws(() => molecule('unknown'), /Unknown/);
  assert.throws(() => m.representation('3D'), /structural/);
  assert.throws(() => m.gap(2).toIR(), /short/);
  atoms.H.at[0] = 2;
  assert.throws(() => draw([['H', 'Cl']]), /positive/);
  assert.equal(m.anchor('H').x, 0);
  assert.equal(
    m
      .representation('lewis')
      .toIR()
      .filter((n) => n.kind === 'point').length,
    6,
  );
});
