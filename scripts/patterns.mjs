// npm run patterns — 예제 소스가 목록, 풀이, 그림의 단일 원본이다.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = join(import.meta.dirname, '..');
const dir = join(root, 'examples', 'patterns');
const output = join(root, 'output', 'patterns');
const subjects = { 'clean-code': '클린 코드', math: '수학', physics: '물리', chemistry: '화학', integrated: '융합' };
const read = (file) => readFileSync(file, 'utf8');
const kit = read(join(dir, '_kit.js'))
  .replace(/^import \* as L from '@jaywoo0830a\/logos';\n/m, '')
  .replace(/^export /gm, '')
  .trimEnd()
  .split('\n')
  .map((line) => (line ? '  ' + line : ''))
  .join('\n');

// 이 예제집에서 쓰는 한 가지 상대 경로를 풀어 단일 파일로 복사할 수 있게 한다.
// 헬퍼는 별도 함수 안에 두어 물리량 L, 좌표 x 같은 지역 변수와 충돌하지 않게 한다.
function standalone(source) {
  const helperImport = /import\s*\{([^}]+)\}\s*from ['"]\.\.\/_kit\.js['"];/;
  const match = source.match(helperImport);
  if (!match) return source;
  const bindings = match[1].trim();
  return (
    source.replace(
      helperImport,
      `import * as LogosCore from '@jaywoo0830a/logos';\nconst { ${bindings} } = layoutTools(LogosCore);`,
    ) + `\nfunction layoutTools(L) {\n${kit}\n  return { ${bindings} };\n}\n`
  );
}

mkdirSync(join(output, 'standalone'), { recursive: true });
const patterns = [];
for (const [folder, subject] of Object.entries(subjects)) {
  const files = readdirSync(join(dir, folder))
    .filter((file) => file.endsWith('.js'))
    .sort();
  for (const file of files) {
    const name = file.slice(0, -3);
    const path = join(dir, folder, file);
    const { default: draw, title, question, solution } = await import(pathToFileURL(path));
    const ir = draw().compile();
    const svg = ir.toSVG({ math: 'text', safe: true }).replace(/@import url\('[^']+'\);/g, '');
    if (ir.cullReport.length || /NaN|undefined|Infinity|@import/.test(svg))
      throw new Error(`${name} SVG를 확인하세요.`);
    const source = read(path);
    const portable = standalone(source);
    const modulePath = join(output, 'standalone', name + '.mjs');
    writeFileSync(modulePath, portable);
    const example = await import(pathToFileURL(modulePath));
    if (example.default().compile().toSVG() !== ir.toSVG())
      throw new Error(`${name} 단일 파일의 그림이 원본과 다릅니다.`);
    writeFileSync(join(output, name + '.svg'), svg);
    patterns.push({
      name,
      subject,
      title,
      question,
      solution,
      source,
      portable,
      image: 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64'),
    });
  }
}
const html = read(join(import.meta.dirname, 'patterns.html'));
const data = JSON.stringify(patterns).replaceAll('<', '\\u003c');
writeFileSync(
  join(output, 'index.html'),
  html.replace('<!--PATTERNS-->', () => data),
);
console.log(`도해 ${patterns.length}개 · output/patterns/index.html`);
