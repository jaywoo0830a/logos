import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { scene, point } from '../index.js';
import { figures as water } from '../examples/recommended/08-water.js';

const dir = new URL('../examples/recommended/', import.meta.url);
const files = readdirSync(dir).filter((file) => file.endsWith('.js'));
test('권장 예제는 중복 이름 없이 결정적으로 컴파일되며 백엔드에 기본 도형만 보낸다', async () => {
  const names = new Set();
  assert.ok(files.length >= 12);
  for (const file of files) {
    const { figures } = await import(new URL(file, dir));
    for (const [name, make, title] of figures) {
      assert.ok(title && !names.has(name), name);
      names.add(name);
      const ir = make().compile();
      const svg = ir.toSVG();
      assert.equal(svg, make().compile().toSVG(), name);
      assert.match(svg, /<(?:path|polygon|circle) /);
      ir.toSVG({ safe: true });
      assert.deepEqual(ir.cullReport, [], name);
      const tikz = ir.toTikZ(),
        asy = ir.toAsymptote(),
        html = ir.toJSXGraphHTML();
      for (const out of [svg, tikz, asy, html]) assert.doesNotMatch(out, /NaN|Infinity|undefined/, name);
      assert.doesNotMatch(tikz, /\\draw\[[^\]]*\] -- |fill=#|draw=#/, name);
      assert.doesNotMatch(asy, /\+fill:|\+ Arrow/, name);
      const kinds = {
        arrow: 'segment',
        path: 'curve',
        circle: 'circle',
        polygon: 'polygon',
        text: 'text',
        point: 'point',
      };
      for (const n of ir) {
        assert.ok(Object.hasOwn(kinds, n.kind), name + ' ' + n.kind);
        assert.ok(html.includes("board.create('" + kinds[n.kind] + "'"), name + ' ' + n.kind);
      }
      if (name === '01-tangent') assert.match(svg, />ℓ<\/text>/);
    }
  }
});
test('JSXGraph: 뷰 범위, 긴 라벨의 따옴표와 꺾쇠를 보존한다', () => {
  const html = scene().view([1, 4], [2, 8]).add(point(2, 3).label("A'</script>")).compile().toJSXGraphHTML();
  assert.ok(html.includes('"boundingbox":[1,8,4,2]'));
  assert.ok(html.includes('\\u003c/script>'));
  assert.equal(html.match(/<\/script>/g).length, 2);
});
test('TikZJax: 구조식과 루이스 전자점식을 실제 SVG로 렌더한다', { timeout: 30000 }, async () => {
  const { tex, svg } = await water[0][1]().compile().toTikZSVG();
  assert.doesNotMatch(tex, /documentclass|begin\{document\}/);
  assert.match(svg, /<svg /);
  assert.match(svg, /<path /);
  assert.match(svg, />O<\/text>/);
});
