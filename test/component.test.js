import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  Component,
  group,
  quantity,
  scene,
  point,
  circle,
  line,
  segment,
  polygon,
  annotate,
  transform,
} from '@jaywoo0830a/logos';
import { scene as mathScene } from '@jaywoo0830a/logos/math';

const near = (x, y) => assert.ok(Math.abs(x - y) < 1e-9, x + ' ≠ ' + y);
test('group: 중첩, 사용자 앵커와 기본 도형에 같은 변환을 적용한다', () => {
  const a = point(1, 0),
    b = point(2, 0);
  const local = group(
    segment(a, b),
    circle.center(b).radius(0.5),
    b.label('B'),
    annotate.arrow(a, b),
    annotate.text(b).label('tip'),
  ).withAnchor('tip', b);
  const image = local.rotate('90°').scale(2).translate(3, -1);
  assert.deepEqual(local.anchor('tip').coords, [2, 0]);
  const end = image.anchor('tip');
  near(end.x, 3);
  near(end.y, 3);
  const ir = scene().add(group(image).translate(-3, 2)).compile();
  const [path, disk, dot, arrow, text] = [...ir].map((n) => n.data);
  near(path.ops[0].x, 0);
  near(path.ops[1].y, 5);
  near(disk.cx, 0);
  near(disk.cy, 5);
  near(disk.r, 1);
  near(dot.y, 5);
  near(arrow.x2, 0);
  near(arrow.y2, 5);
  near(text.y, 5);
  near(ir.o.world.xmin, -1.2);
  near(ir.o.world.ymax, 6.3);
  assert.equal(ir.o.equal, true);
  assert.equal(scene().equal(false).add(image).compile().o.equal, false);
  assert.equal(scene().add(a).compile().o.equal, false);
  assert.equal(scene, mathScene);
});
test('group: 피벗, 스타일, 자식의 변환과 좌표계를 보존한다', () => {
  const p = polygon(point(1, 1), point(2, 1), point(1, 3)).apply(transform.translate(1, 0)).fill('#fefefe');
  const g = group(p)
    .withAnchor('pivot', [2, 1])
    .rotate(Math.PI / 2, [2, 1])
    .color('red')
    .opacity(0.5);
  const [n] = g.toIR();
  near(n.data.pts[2][0], 0);
  near(n.data.pts[2][1], 1);
  assert.equal(n.data.color, 'red');
  assert.equal(n.data.fill, '#fefefe');
  assert.equal(n.data.style.opacity, 0.5);
  assert.equal(n.data.transforms, undefined);
  assert.equal(g.add(point(0, 0)).parts().length, 2);
  assert.equal(g.parts().length, 1);
  assert.equal(p.conf.color, undefined);
  assert.throws(() => g.anchor('x'), /anchor/);
  assert.throws(() => g.scale(0), /positive/);
  assert.throws(() => g.apply(transform.scale(2, 3)).toIR(), /uniform/);
  assert.throws(() => g.rotate('30degx'), /radians/);
  assert.throws(() => group({}).toIR(), /Drawable/);
  assert.throws(() => group().withAnchor('bad', [1, 2, 3]), /2D/);
});
test('group: 이동된 직선은 로컬 뷰로 클리핑하고 라벨 오프셋은 px로 유지한다', () => {
  const g = group(line.vertical(1).label('axis', { dx: 11, dy: -7 })).translate(40, 90);
  const [path, label] = scene().view([40, 42], [89, 91]).add(g).compile();
  assert.deepEqual(path.data.ops, [
    { op: 'M', x: 41, y: 89 },
    { op: 'L', x: 41, y: 91 },
  ]);
  assert.equal(label.data.text, 'axis');
  assert.equal(label.data.dxPx, 11);
  near(label.data.y, 90.6);
});
test('Component: 플러그인 전역 등록 없이 확장 가능', () => {
  class Link extends Component {
    constructor() {
      super('link');
    }
    anchors() {
      return { end: [1, 0] };
    }
    parts() {
      return [segment([0, 0], this.anchors().end)];
    }
  }
  const link = new Link().rotate(quantity(90, 'deg')).translate(1, 1);
  near(link.anchor('end').y, 2);
  assert.match(scene().add(link).compile().toSVG(), /<path /);
});
test('quantity: 단위 환산과 차원 검사', () => {
  const a = quantity(125, 'cm');
  near(a.to('m').value, 1.25);
  assert.equal(String(a), '125 cm');
  assert.equal(a.to('mm').value, 1250);
  assert.equal(quantity(500, 'ms').to('s').value, 0.5);
  assert.equal(quantity(2, 'kN').to('N').value, 2000);
  assert.throws(() => a.to('kg'), /convert/);
  assert.throws(() => quantity(Infinity, 'N'), /finite/);
  assert.throws(() => quantity(1, 'constructor'), /unit/);
  assert.ok(Object.isFrozen(a));
});
test('여러 패널에서 화살촉과 배경 ID가 겹치지 않는다', async () => {
  const { panels } = await import('../index.js');
  const fig = (color) =>
    scene()
      .view([-1, 1], [-1, 1])
      .add(annotate.arrow([0, 0], [1, 1]).color(color))
      .compile();
  const svg = panels([fig('red'), fig('blue')]).toSVG();
  const ids = Array.from(svg.matchAll(/ id="([^"]+)"/g), (m) => m[1]);
  assert.equal(new Set(ids).size, ids.length);
  for (const m of svg.matchAll(/url\(#([^)]+)\)/g)) assert.ok(ids.includes(m[1]));
});
