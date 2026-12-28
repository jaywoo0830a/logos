// npm run recommended의 두 번째 단계. 코드와 SVG, 선택적 PNG를 한 HTML 파일에 담는다.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const dir = join(root, 'output', 'recommended');
const manifest = JSON.parse(readFileSync(join(dir, 'manifest.json'), 'utf8'));
const esc = (text) =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const uri = (type, data) => 'data:' + type + ';base64,' + Buffer.from(data).toString('base64');

const cards = manifest.figures.map(({ name, title }) => {
  if (!/^\d\d-[a-z-]+$/.test(name)) throw new Error('Unexpected sketch name: ' + name);
  const [subject, heading] = title.split(' · ').map(esc);
  const js = readFileSync(join(root, 'examples', 'recommended', name + '.js'), 'utf8');
  const svg = readFileSync(join(dir, name + '.svg'), 'utf8').replace(/@import url\('[^']+'\);/g, '');
  const png =
    manifest.formats.includes('png') && !manifest.missingPNG?.includes(name)
      ? uri('image/png', readFileSync(join(dir, name + '.png')))
      : null;
  const topics = subject.replace('역학', '물리');
  return `<article data-topics="${topics}" id="${name}">
    <div class="meta"><span>${name.slice(0, 2)}</span> ${subject}</div>
    <h2>${heading}</h2>
    <img alt="${heading}" width="640" height="384" src="${uri('image/svg+xml', svg)}">
    <div class="tools">
      <button class="source" aria-expanded="false" aria-controls="code-${name}">코드 보기</button>
      <a download="${name}.js" href="${uri('text/javascript', js)}">JS</a>
      <a download="${name}.svg" href="${uri('image/svg+xml', svg)}">SVG</a>
      ${png ? `<a download="${name}.png" href="${png}">PNG</a>` : ''}
    </div>
    <section id="code-${name}" hidden><header>${name}.js<button class="copy">복사</button></header>
      <pre tabindex="0"><code>${esc(js.trimEnd())}</code></pre></section>
  </article>`;
});

const html = `<!doctype html>
<html lang="ko"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Logos · 과학 도해 예제집</title>
<style>
*{box-sizing:border-box}body{margin:0;color:#182e42;background:#f4f5f2;font:16px/1.55 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo",sans-serif;word-break:keep-all}
main{max-width:1250px;margin:auto;padding:42px 4% 60px}
.brand{display:flex;align-items:baseline;gap:12px;color:#116b62;font:italic bold 29px Georgia,serif}
.brand span,.meta,header{font:normal 13px/1.5 ui-monospace,monospace}
h1{font-size:clamp(28px,4vw,46px);letter-spacing:-.05em;margin:18px 0 4px}
p{margin:0 0 24px;color:#476070}
nav,.tools,header{display:flex;align-items:center;gap:8px}
nav{margin:28px 0 20px;border-bottom:1px solid #cdd7da;flex-wrap:wrap}
button,a{font:inherit;font-size:14px;font-weight:600;color:inherit;background:none;border:0;padding:9px 12px;cursor:pointer;text-decoration:none}
nav button{border-bottom:3px solid transparent}nav [aria-pressed=true]{color:#116b62;border-color:#116b62}
#count{margin-left:auto;font-size:13px;color:#476070}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:start;gap:22px}
article{background:white;border:1px solid #d9e0e1;border-radius:12px;overflow:hidden;min-width:0}
.meta{margin:20px 22px 5px;color:#116b62;font-weight:600}.meta span{margin-right:9px;border-right:1px solid #bacaca;padding-right:12px}
h2{font-size:20px;line-height:1.35;margin:0 22px 14px;letter-spacing:-.035em}
img{display:block;width:100%;height:auto}
.tools{padding:12px 16px;border-top:1px solid #edf1f1}
.source{margin-right:auto;color:#116b62;background:#e9f4f0;border-radius:7px}
button:hover,a:hover{text-decoration:underline;text-underline-offset:4px}
section{background:#14283b;color:#e7f4f8}
header{padding:6px 18px;justify-content:space-between;border-bottom:1px solid #385165;color:#b6e3d8}
pre{margin:0;padding:16px 20px;overflow:auto;font:13px/1.7 ui-monospace,monospace;max-height:520px}
footer{color:#506878;font-size:14px;margin-top:32px}
@media(max-width:820px){.grid{grid-template-columns:1fr}main{padding-top:20px}nav button{padding:8px}h2{font-size:18px}}
@media print{body{background:white}.grid{display:block}nav,.tools,section{display:none}article{break-inside:avoid;margin-bottom:15px}img{max-width:500px;margin:auto}}
</style></head>
<body><main>
<div class="brand">Logos <span>v${esc(manifest.logos)}</span></div>
<h1>과학 도해 예제집</h1>
<p>그림 아래에서 작성 코드를 확인하거나 JS 스케치와 그림 파일을 저장하세요.</p>
<nav aria-label="분야 선택"><button aria-pressed="true">전체</button><button>수학</button><button>물리</button><button>화학</button><button>융합</button><span id="count" aria-live="polite">${cards.length}개</span></nav>
<div class="grid">${cards.join('\n')}</div>
<footer>Node.js 24 이상에서 Logos를 설치한 뒤 <code>npx logos render 파일명.js --out out</code>으로 스케치를 다시 그릴 수 있습니다.</footer>
</main>
<script>
const all = selector => document.querySelectorAll(selector);
for(const button of all('nav button')){
  button.onclick=()=>{
    for(const item of all('nav button')) item.setAttribute('aria-pressed',String(item===button));
    const topic=button.textContent;
    for(const article of all('article')) article.hidden=topic!=='전체'&&!article.dataset.topics.includes(topic==='융합'?'×':topic);
    document.getElementById('count').textContent=all('article:not([hidden])').length+'개';
  };
}
for(const button of all('.source')){
  button.onclick=()=>{
    const panel=document.getElementById(button.getAttribute('aria-controls'));
    panel.hidden=!panel.hidden;
    button.setAttribute('aria-expanded',String(!panel.hidden));
    button.textContent=panel.hidden?'코드 보기':'코드 닫기';
  };
}
for(const button of all('.copy')){
  button.onclick=async()=>{
    const code=button.closest('section').querySelector('code');
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent='복사됨';
    } catch {
      const range=document.createRange();
      range.selectNodeContents(code);
      const selection=window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent='코드를 선택했습니다';
    }
    setTimeout(()=>{button.textContent='복사'},2000);
  };
}
</script></body></html>`;
writeFileSync(join(dir, 'guide.html'), html);
console.log('그림과 코드 · output/recommended/guide.html');
