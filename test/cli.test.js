// test/cli.test.js — 워크플로우 CLI(bin/logos.mjs) 회귀 테스트
//
//   "패키지 설치 → 스케치 작성 → CLI 실행 → 원하는 디렉토리에 렌더" 흐름을
//   임시 프로젝트에서 실제로 돌려본다(도커 없이 CLI 만 — bash/도커 스크립트는 Linux 전용).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const REPO = join(import.meta.dirname, '..');
const CLI = join(REPO, 'bin', 'logos.mjs');

/** CLI 실행 — {status, stdout, stderr} */
function cli(args, opts = {}) {
  const r = spawnSync(process.execPath, [CLI, ...args], { encoding: 'utf8', ...opts });
  return { status: r.status, stdout: r.stdout || '', stderr: r.stderr || '' };
}

/** 임시 스케치 프로젝트 — node_modules/@jaywoo0830a/logos 심링크까지(=패키지 설치 상태) */
function project(sketches = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'logos-cli-'));
  mkdirSync(join(dir, 'sketches'), { recursive: true });
  mkdirSync(join(dir, 'node_modules', '@jaywoo0830a'), { recursive: true });
  symlinkSync(REPO, join(dir, 'node_modules', '@jaywoo0830a', 'logos'));
  for (const [name, body] of Object.entries(sketches)) writeFileSync(join(dir, 'sketches', name), body);
  return dir;
}

const SKETCH_ONE = `
import { scene, point } from '@jaywoo0830a/logos';
export const title = '한 장';
export default scene().view([0, 2], [0, 2]).add(point(1, 1).dot());
`;

const SKETCH_MANY = `
import { scene, point } from '@jaywoo0830a/logos';
export const figures = {
  'many-a': () => scene().view([0, 2], [0, 2]).add(point(0.5, 0.5).dot()),
  'many-b': scene().view([0, 2], [0, 2]).add(point(1.5, 1.5).dot()),
};
`;

const SKETCH_ARRAY = `
import { scene, point } from '@jaywoo0830a/logos';
export const figures = [['arr-first', () => scene().view([0, 1], [0, 1]).add(point(0.5, 0.5)), '첫째']];
`;

const SKETCH_PLUGIN = `
import { scene, point, use, plugins } from '@jaywoo0830a/logos';
import extras from '@jaywoo0830a/logos/plugins/geometry-extras.js';
use(extras, { watermark: false });
export default scene().view([-2, 2], [-2, 2]).equal().add(plugins.ray(point(0, 0), point(1, 1)));
`;

test('cli: --help / --version / 알 수 없는 명령', () => {
  const help = cli(['--help']);
  assert.equal(help.status, 0);
  assert.match(help.stdout, /사용법/);
  assert.match(help.stdout, /logos render/);

  const v = cli(['--version']);
  assert.equal(v.status, 0);
  assert.match(v.stdout.trim(), /^\d+\.\d+\.\d+$/);

  const bad = cli(['nope']);
  assert.equal(bad.status, 2, '알 수 없는 명령 → 2');
  assert.match(bad.stderr, /알 수 없는 명령/);

  const badOpt = cli(['render', '--wat']);
  assert.equal(badOpt.status, 2);
  assert.match(badOpt.stderr, /알 수 없는 옵션/);

  // 하위 명령 뒤의 --help 도 도움말(오류 아님)
  for (const c of [
    ['render', '--help'],
    ['new', '-h'],
    ['serve', '--help'],
  ]) {
    const h = cli(c);
    assert.equal(h.status, 0, `${c.join(' ')} → 0`);
    assert.match(h.stdout, /사용법/);
  }
});

test('cli new: 스케치 폴더 뼈대 생성(패키지 의존성 포함)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'logos-new-'));
  try {
    const r = cli(['new', join(dir, 'sketches')]);
    assert.equal(r.status, 0, r.stderr);
    for (const f of ['sketch.js', 'package.json', '.gitignore', 'README.md']) {
      assert.ok(existsSync(join(dir, 'sketches', f)), `${f} 생성`);
    }
    const pkg = JSON.parse(readFileSync(join(dir, 'sketches', 'package.json'), 'utf8'));
    assert.ok(pkg.dependencies['@jaywoo0830a/logos'], '패키지 의존성');
    assert.equal(pkg.type, 'module');
    assert.match(readFileSync(join(dir, 'sketches', 'sketch.js'), 'utf8'), /from '@jaywoo0830a\/logos'/);
    // 두 번째 호출은 기존 파일을 덮어쓰지 않는다
    writeFileSync(join(dir, 'sketches', 'sketch.js'), '// 사용자 편집');
    const r2 = cli(['new', join(dir, 'sketches')]);
    assert.equal(r2.status, 0);
    assert.match(r2.stderr, /이미 있습니다/);
    assert.equal(readFileSync(join(dir, 'sketches', 'sketch.js'), 'utf8'), '// 사용자 편집');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('cli render: 원하는 디렉토리에 SVG + 갤러리 + manifest 를 만든다', () => {
  const dir = project({ 'one.js': SKETCH_ONE });
  const out = join(dir, 'build', 'figures'); // 프로젝트 안의 임의 깊이
  try {
    const r = cli(['render', 'sketches', '--out', out], { cwd: dir });
    assert.equal(r.status, 0, r.stderr);
    assert.ok(existsSync(join(out, 'one.svg')), 'SVG');
    assert.ok(existsSync(join(out, 'index.html')), '갤러리');
    assert.ok(existsSync(join(out, 'manifest.json')), 'manifest');
    const svg = readFileSync(join(out, 'one.svg'), 'utf8');
    assert.ok(svg.startsWith('<svg'), 'SVG 루트');
    assert.ok(!/NaN/.test(svg), 'NaN 없음');
    const html = readFileSync(join(out, 'index.html'), 'utf8');
    assert.match(html, /<object data="one\.svg"/, '갤러리에 figure 임베드');
    const m = JSON.parse(readFileSync(join(out, 'manifest.json'), 'utf8'));
    assert.equal(m.ok, 1);
    assert.equal(m.fail, 0);
    assert.deepEqual(m.figures, [{ name: 'one', title: '한 장' }]);
    const png = existsSync(join(out, 'one.png'));
    assert.deepEqual(m.formats, png ? ['svg', 'png'] : ['svg']);
    if (!png) assert.deepEqual(m.missingPNG, ['one']);
    assert.equal(m.src, 'sketches');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('cli render: 한 파일 다장(figures 객체/배열) + --no-png + --json', () => {
  const dir = project({ 'a.js': SKETCH_MANY, 'b.js': SKETCH_ARRAY });
  const out = join(dir, 'out');
  try {
    const r = cli(['render', 'sketches', '--out', 'out', '--no-png', '--json'], { cwd: dir });
    assert.equal(r.status, 0, r.stderr);
    const m = JSON.parse(r.stdout);
    assert.deepEqual(
      m.figures.map((f) => f.name),
      ['many-a', 'many-b', 'arr-first'],
    );
    assert.equal(m.figures[2].title, '첫째', '배열 형식의 제목');
    assert.deepEqual(m.formats, ['svg'], '--no-png');
    assert.ok(existsSync(join(out, 'many-a.svg')) && existsSync(join(out, 'many-b.svg')));
    assert.ok(!existsSync(join(out, 'many-a.png')), 'PNG 미생성');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('cli render: 플러그인 subpath export(logos/plugins/*.js) 사용', () => {
  const dir = project({ 'plug.js': SKETCH_PLUGIN });
  try {
    const r = cli(['render', 'sketches', '--out', 'out', '--no-png'], { cwd: dir });
    assert.equal(r.status, 0, r.stderr);
    const svg = readFileSync(join(dir, 'out', 'plug.svg'), 'utf8');
    assert.ok(svg.includes('<path'), 'ray 가 그려짐');
    assert.ok(!/NaN/.test(svg));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('cli: 오류 경로 — 없는 폴더 / 스케치 없음 / 그림 예외 → exit 2·1', () => {
  const dir = project({ 'bad.js': `throw new Error('스케치 폭발');` });
  try {
    const missing = cli(['render', 'sketches', '--out', 'out', '--src', 'nope'], { cwd: dir });
    assert.equal(missing.status, 2, '없는 소스 폴더 → 2');
    assert.match(missing.stderr, /없습니다/);

    const none = cli(['render', 'emptydir', '--out', 'out'], {
      cwd: dir,
      env: { ...process.env, X: '1' },
    });
    assert.equal(none.status, 2, '없는 폴더');
    // 빈 폴더는 "스케치를 찾지 못했습니다"
    mkdirSync(join(dir, 'emptydir'), { recursive: true });
    const empty = cli(['render', 'emptydir', '--out', 'out'], { cwd: dir });
    assert.equal(empty.status, 2);
    assert.match(empty.stderr, /스케치를 찾지 못했습니다/);

    // 파일이 예외를 던지면: 실패로 집계하고 exit 1 (다른 스케치는 계속)
    writeFileSync(join(dir, 'sketches', 'ok.js'), SKETCH_ONE);
    const r = cli(['render', 'sketches', '--out', 'out', '--no-png'], { cwd: dir });
    assert.equal(r.status, 1, '일부 실패 → 1');
    const m = JSON.parse(readFileSync(join(dir, 'out', 'manifest.json'), 'utf8'));
    assert.equal(m.fail, 1);
    assert.equal(m.ok, 1);
    assert.match(m.errors[0].error, /스케치 폭발/);
    assert.ok(existsSync(join(dir, 'out', 'ok.svg')), '정상 스케치는 렌더됨');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('cli render: --dry-run 은 렌더하지 않고, --clean 은 생성물만 지운다', () => {
  const dir = project({ 'one.js': SKETCH_ONE });
  const out = join(dir, 'out');
  try {
    const dry = cli(['render', 'sketches', '--out', 'out', '--dry-run'], { cwd: dir });
    assert.equal(dry.status, 0);
    assert.match(dry.stdout, /one/);
    assert.ok(!existsSync(out), 'dry-run 은 폴더를 만들지 않는다');

    cli(['render', 'sketches', '--out', 'out', '--no-png'], { cwd: dir });
    writeFileSync(join(out, '사용자메모.txt'), '지우면 안 됨');
    writeFileSync(join(out, 'old.svg'), '<svg/>'); // 이전 잔재(manifest 에 없음)
    const clean = cli(['render', 'sketches', '--out', 'out', '--no-png', '--clean'], { cwd: dir });
    assert.equal(clean.status, 0, clean.stderr);
    assert.ok(existsSync(join(out, '사용자메모.txt')), '사용자 파일은 보존');
    assert.ok(existsSync(join(out, 'one.svg')), '생성물 재생성');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test(
  'cli: bash 워크플로우 스크립트가 리눅스에서 문법/도움말을 통과한다',
  { skip: process.platform !== 'linux' },
  () => {
    for (const s of ['install.sh', 'render.sh', 'serve.sh', 'build-image.sh']) {
      const r = spawnSync('bash', [join(REPO, 'scripts', s), '--help'], { encoding: 'utf8' });
      assert.equal(r.status, 0, `${s} --help`);
      assert.match(r.stdout, /사용법/, `${s} 도움말`);
    }
    const lib = spawnSync('bash', ['-n', join(REPO, 'scripts', 'lib', 'common.sh')], { encoding: 'utf8' });
    assert.equal(lib.status, 0, 'common.sh 문법');
  },
);

const SKETCH_TWO = `
import { scene, point } from '@jaywoo0830a/logos';
export default scene().view([0, 2], [0, 2]).add(point(0.5, 0.5).dot());
`;

const SKETCH_LABEL = `
import { scene, point, annotate } from '@jaywoo0830a/logos';
export default scene().axes({ y: { label: 'y' } }).view([0, 1], [0, 1])
  .add(annotate.text(point(0.06, 0.6)).label('AAA').font(11).anchor('end'));
`;

test('cli render: 파일 하나만 / 여러 대상(셸이 펼친 glob)을 렌더한다', () => {
  const dir = project({ 'one.js': SKETCH_ONE, 'two.js': SKETCH_TWO });
  try {
    const one = cli(['render', 'sketches/one.js', '--out', 'out', '--no-png'], { cwd: dir });
    assert.equal(one.status, 0, one.stderr);
    assert.ok(existsSync(join(dir, 'out', 'one.svg')), 'one.js 는 렌더');
    assert.ok(!existsSync(join(dir, 'out', 'two.svg')), 'two.js 는 렌더하지 않음');

    const both = cli(['render', 'sketches/one.js', 'sketches/two.js', '--out', 'out2', '--no-png'], { cwd: dir });
    assert.equal(both.status, 0, both.stderr);
    assert.ok(existsSync(join(dir, 'out2', 'one.svg')) && existsSync(join(dir, 'out2', 'two.svg')), '두 파일 모두');

    const miss = cli(['render', 'sketches/nope.js', '--out', 'out3'], { cwd: dir });
    assert.equal(miss.status, 2, '없는 파일 → 2');
    assert.match(miss.stderr, /대상이 없습니다/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('cli render: --recursive 는 하위 폴더를 찾고 `_`·`.` 접두는 건너뛴다', () => {
  const dir = project({ 'top.js': SKETCH_ONE, '_skip.js': SKETCH_ONE });
  try {
    mkdirSync(join(dir, 'sketches', 'sub'), { recursive: true });
    writeFileSync(join(dir, 'sketches', 'sub', 'nested.js'), SKETCH_TWO);

    const flat = cli(['render', 'sketches', '--out', 'out1', '--no-png', '--dry-run'], { cwd: dir });
    assert.equal(flat.status, 0, flat.stderr);
    assert.match(flat.stdout, /top/);
    assert.ok(!/nested/.test(flat.stdout), '비재귀는 하위 폴더 제외');
    assert.ok(!/_skip/.test(flat.stdout), '`_` 접두 제외');

    const rec = cli(['render', 'sketches', '--out', 'out2', '--no-png', '--dry-run', '--recursive'], { cwd: dir });
    assert.equal(rec.status, 0, rec.stderr);
    assert.match(rec.stdout, /nested/, '재귀는 하위 폴더 포함');
    assert.ok(!/_skip/.test(rec.stdout), '`_` 접두는 재귀에서도 제외');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('cli render: --layout 이 라벨 자동 배치를 켠다', () => {
  const dir = project({ 'label.js': SKETCH_LABEL });
  try {
    assert.equal(cli(['render', 'sketches/label.js', '--out', 'plain', '--no-png'], { cwd: dir }).status, 0);
    assert.equal(cli(['render', 'sketches/label.js', '--out', 'laid', '--no-png', '--layout'], { cwd: dir }).status, 0);
    const plain = readFileSync(join(dir, 'plain', 'label.svg'), 'utf8');
    const laid = readFileSync(join(dir, 'laid', 'label.svg'), 'utf8');
    assert.notEqual(plain, laid, '--layout 이 어노테이션 오프셋을 바꾼다');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
