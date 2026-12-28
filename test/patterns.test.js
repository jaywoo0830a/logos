import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import references from './pattern-values.json' with { type: 'json' };

const subjects = { 'clean-code': 'd', math: 'm', physics: 'p', chemistry: 'c', integrated: 'x' };

for (const [subject, prefix] of Object.entries(subjects)) {
  test(`${subject} 권장 패턴 30개가 서로 다른 문제와 도해를 생성한다`, async () => {
    const dir = new URL(`../examples/patterns/${subject}/`, import.meta.url);
    const files = readdirSync(dir)
      .filter((f) => f.endsWith('.js'))
      .sort();
    const titles = new Set(),
      questions = new Set(),
      drawings = new Set(),
      checked = [];
    assert.equal(files.length, 30);
    for (const [index, file] of files.entries()) {
      const name = file.slice(0, -3);
      assert.ok(name.startsWith(prefix + String(index + 1).padStart(2, '0') + '-'), file);
      const example = await import(new URL(file, dir));
      const { title, question, solution, default: draw } = example;
      for (const field of [title, question, solution]) assert.ok(field?.trim(), file);
      titles.add(title);
      questions.add(question);
      const ir = draw().compile();
      const svg = ir.toSVG({ math: 'text', safe: true });
      assert.deepEqual(ir.cullReport, [], name);
      assert.match(svg, /<(?:path|polygon|circle|line|polyline) /, name);
      assert.equal(svg, draw().compile().toSVG({ math: 'text', safe: true }), name);
      drawings.add(svg);
      for (const output of [svg, ir.toTikZ(), ir.toAsymptote(), ir.toJSXGraphHTML()]) {
        assert.doesNotMatch(output, /NaN|Infinity|undefined/, name);
      }
      if ('result' in example) {
        const expected = references[name];
        assert.ok(Number.isFinite(expected), name);
        const tolerance = Math.max(1e-10, Math.abs(expected) * 1e-5);
        assert.ok(Math.abs(example.result - expected) <= tolerance, `${name} · ${example.result} ≠ ${expected}`);
        checked.push(name);
      }
    }
    assert.deepEqual(
      checked,
      Object.keys(references)
        .filter((k) => k.startsWith(prefix))
        .sort(),
    );
    for (const set of [titles, questions, drawings]) assert.equal(set.size, files.length);
  });
}

test('구의 적도와 평행 단면이 닫힌 강조선으로 남고 안장면에 두 단면이 보인다', async () => {
  const { red, teal } = await import('../examples/patterns/_kit.js');
  const { default: globe } = await import('../examples/patterns/clean-code/d29-projection.js');
  const { default: section } = await import('../examples/patterns/math/m28-sphere-cut.js');
  const { default: saddle } = await import('../examples/patterns/math/m29-saddle.js');
  function trace(draw, color) {
    const paths = [...draw().compile()].filter((n) => n.kind === 'path' && n.data.color === color);
    assert.equal(paths.length, 1);
    const ops = paths[0].data.ops;
    assert.ok(ops.length > 3);
    return ops;
  }
  for (const draw of [globe, section]) {
    const ops = trace(draw, red);
    const start = ops[0],
      end = ops.at(-1);
    assert.ok(Math.hypot(start.x - end.x, start.y - end.y) < 1e-8);
    assert.ok(ops.some((p) => Math.hypot(p.x - start.x, p.y - start.y) > 1));
  }
  for (const color of [red, teal]) trace(saddle, color);
});
