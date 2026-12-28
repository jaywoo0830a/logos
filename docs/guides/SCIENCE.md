# 수학·물리·화학 도해 작성 가이드

![왼쪽부터 삼각형의 회전, 경사면 위의 물체, 물의 구조식과 루이스 구조](science.svg)

`@jaywoo0830a/logos`는 기존 수학 API와 `scene`, `group`, `quantity`를 내보냅니다. `/math`는 같은 진입점의 별칭입니다. 역학과 분자 도식은 각각 `/physics`, `/chemistry`에서 가져옵니다. 모든 예제는 Node.js 24 이상, ESM 기준입니다. 전역 플러그인 설치 과정은 없습니다.

## 1. 한 그림에서 모델과 도면을 분리하기

```js
import { scene, quantity, kit } from '@jaywoo0830a/logos';
import { block, inclinedPlane, force, freeBody } from '@jaywoo0830a/logos/physics';

const ramp = inclinedPlane().length(8).angle('30°');
const box = block().mass(quantity(1500, 'g')).on(ramp, 0.55);
const forces = [force.gravity(box), force.normal(box), force.friction(box, { mu: 0.35, motion: 'backward' })];
const arrows = freeBody(box, forces, { perNewton: 0.16 });
const sketch = scene().size(640, 400).add(ramp, box, arrows);
await kit.saveFigure(sketch, { dir: 'output', name: 'ramp' });
```

`scene().add(arrows)`만 쓰면 힘만 남은 자유물체도를 얻습니다. `forces[0].magnitude`는 14.715 N이고 도면의 화살표 길이는 14.715 × 0.16입니다. 같은 축척으로 그려야 힘의 상대 크기가 보존됩니다.

| 값                      | 기본 단위   | 적용 범위                                                         |
| ----------------------- | ----------- | ----------------------------------------------------------------- |
| 팔레트·텍스트 위치      | px          | 글자 크기, 선 두께, `label`의 `dx`, `dy`                          |
| 도면 좌표               | 임의의 길이 | 점, 도형 크기, 경사면 길이, 코일 폭, 분자 좌표                    |
| 질량·힘·가속도          | kg, N, m/s² | `mass`, `force`, `g`                                              |
| 물리적 길이·용수철 상수 | m, N/m      | `pendulum.length`, `force.hooke`의 `extension`, `stiffness`       |
| 각도                    | rad         | 숫자는 라디안, 도는 `'30°'`, `'30deg'` 또는 `quantity(30, 'deg')` |

`quantity(10, 'cm').to('m').value`는 `0.1`입니다. 지원 단위는 `kg g`, `m cm mm`, `s ms`, `N mN kN`, `N/m N/cm`, `m/s² m/s^2`, `rad deg °`입니다. 같은 차원의 단위끼리만 변환합니다. 예를 들어 `block().mass(quantity(2, 'N'))`은 예외를 던집니다.

## 2. 연결점으로 조립하기

```js
import { point, segment, group, scene } from '@jaywoo0830a/logos';

const link = group(segment([0, 0], [2, 0])).withAnchor('end', [2, 0]);
const first = link.rotate('30°');
const joint = first.anchor('end');
const second = link.rotate('-40°').translate(joint.x, joint.y);
const diagram = scene().add(first, second, joint.dot(), second.anchor('end').label('P'));
```

- `withAnchor(name, p)`는 로컬 좌표를 등록하고 `anchor(name)`은 변환된 `Point`를 돌려줍니다. `group`은 기본으로 `origin`을 가집니다. 중첩 그룹에서 외부로 공개할 점을 명시적으로 등록하세요.
- 메서드는 새 객체를 반환합니다. 이미 꺼낸 점은 그 시점의 값입니다. 위치를 바꿀 때는 바뀐 객체에서 연결점을 다시 얻어 주변 도형도 조립하세요.
- `rotate(angle, pivot?)`, `scale(k)`, `translate(dx, dy)`가 호출 순서대로 적용됩니다. 회전 중심의 기본값은 원점입니다. 반지름도 균일하게 확대되며 글자와 마커의 화면 크기는 유지됩니다.
- `Component`가 있는 장면은 기본적으로 양축의 축척을 맞춥니다. `scene().equal(false)`로 해제하면 각도와 힘의 비율이 왜곡될 수 있습니다. 도면 경계에는 글자의 실제 폭이 들어가지 않으므로 긴 라벨은 `view`로 여백을 확보하세요.
- 그룹 변환의 대상은 2D 점, 경로, 선분, 다각형, 직사각형, 원, 타원, 텍스트, 화살표입니다. 비균일 확대, 반사, 3D 투영 및 독자적인 클리핑을 쓰는 노드는 이 변환의 지원 범위 밖입니다. 무한 직선이나 뷰 의존 곡선을 묶으면 명시적으로 `view`를 지정하세요.

## 3. 역학

| 작성법                                       | 의미와 연결점                                                                                                                                     |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `inclinedPlane().at(P).length(L).angle(a)`   | 경사면의 빗변 길이 L. `start`, `end`, `foot`, `center`와 `pointAt(t)`. −90° < a < 90°                                                             |
| `block().size(w, h).mass(m).on(ramp, t)`     | 밑변 중앙이 경사면의 t 지점에 놓임. 0 ≤ t ≤ 1, 기본 0.5. `at(P)`는 지지면을 해제하고 중심을 지정                                                  |
| `block().anchor(name)`                       | `center`, `top`, `bottom`, `left`, `right`, `topLeft`, `topRight`, `bottomLeft`, `bottomRight`                                                    |
| `force.applied(P, fx, fy)`                   | P에서 작용하는 힘. `.vector`는 두 성분, `.magnitude`는 크기. `tail`, `tip`은 도면상의 시작점과 끝점                                               |
| `force.resultant(...forces)`                 | 힘의 벡터 합을 첫 힘의 작용점에서 표시. 합력이 0이면 화살표 생략                                                                                  |
| `spring(A, B).turns(n).width(w)`             | 도면의 두 점을 잇는 코일. `start`, `center`, `end`                                                                                                |
| `pulley(P).radius(r)`                        | 중심과 상하좌우 연결점. `overPulley(wheel, left, right)`는 위쪽 반원과 양쪽 선분을 반환. 줄이 수직으로 접하도록 양 끝의 x 좌표를 좌우 앵커에 맞춤 |
| `pendulum(P).length(m).angle(a).perMeter(s)` | 아래쪽 수직선을 기준으로 한 변위각. `pivot`, `bob`, `equilibrium`. `smallAnglePeriod(g)`는 소각 근사 주기(초)                                     |

중력가속도 기본값은 9.81 m/s²입니다. `force.gravity(box, { g })`는 수직 아래로 작용합니다. `force.normal(box, { g })`은 정지한 지지면에서 법선 가속도가 0이고 다른 외력의 법선 성분이 없다고 가정해 N = mg cos θ로 계산합니다. 다른 힘이 법선 성분을 가지면 직접 `force.applied`로 지정하세요.

`force.friction(box, { mu, motion, g })`은 운동 마찰만 다룹니다. `forward`는 경사면의 시작점에서 끝점으로 이동하는 경우이고 `backward`는 반대입니다. 마찰력은 운동 반대 방향으로 크기가 μN입니다. `force.hooke(P, { stiffness, extension, angle })`은 지정한 축에서 F = −kΔx를 계산합니다. 부호가 있는 변위를 입력하세요.

힘은 질점으로 근사하며 토크, 정지 마찰, 동역학을 자동으로 풀지 않습니다. `perNewton`과 `perMeter`는 도면의 축척입니다. 모델을 먼저 계산한 뒤 완성된 그림을 그룹으로 묶어 배치하세요. 회전한 도면이 중력 방향 등 물리 조건을 다시 계산하지는 않습니다.

## 4. 분자 도식

```js
import { scene, annotate } from '@jaywoo0830a/logos';
import { molecule } from '@jaywoo0830a/logos/chemistry';

const water = molecule('H2O');
const angle = annotate
  .angle(water.anchor('H1'), water.anchor('O'), water.anchor('H2'))
  .arc({ radius: 0.75 })
  .label('104.5°');
const lewis = water.representation('lewis').translate(5, 0);
const diagram = scene().size(800, 350).add(water, angle, lewis);
```

기본 표현은 `structural`입니다. `lewis`는 결합선에 비공유 전자쌍을 점 두 개씩 추가합니다. 기존 `Drawable.as(name)`은 도형의 이름을 설정합니다. `gap(r)`은 결합선이 원자 중심에서 떨어지는 거리와 전자쌍의 배치 반경입니다.

| 내장 모델  | 원자 연결점              |
| ---------- | ------------------------ |
| `H2O`      | `O`, `H1`, `H2`          |
| `CO2`      | `C`, `O1`, `O2`          |
| `N2`, `H2` | `N1`·`N2` 또는 `H1`·`H2` |
| `CH4`      | `C`, `H1`부터 `H4`       |

다른 분자는 [메탄올 예제](../../examples/recommended/10-custom-molecule.js)처럼 `molecule({ atoms, bonds })`에 그래프를 넘깁니다. `atoms`는 ID를 키로 하는 객체이며 각 값은 `{ symbol, at, pairs? }`입니다. `pairs`는 양의 x축 기준 전자쌍 방향 목록입니다. `bonds`의 각 항목은 `[from, to, order]`이고 차수는 1(기본), 2, 3입니다.

존재하지 않는 원자, 자기 결합, 중복 결합, 길이가 0인 결합은 거부합니다. 원자가, 전하, 정확한 3D 구조는 자동 검증하지 않습니다. 특히 CH₄의 평면 배치는 결합 관계를 나타냅니다. 물의 104.5°는 도식에 쓰는 근삿값입니다.

## 5. 새 분야 추가하기

```js
import { Component, segment, circle, point } from '@jaywoo0830a/logos';

class Link extends Component {
  constructor(length) {
    super('link', { length });
  }
  anchors() {
    return { start: [0, 0], end: [this.conf.length, 0] };
  }
  parts() {
    const { start, end } = this.anchors();
    return [segment(start, end), circle.center(point(end)).radius(0.12)];
  }
}
```

`anchors()`와 `parts()`는 로컬 좌표만 씁니다. `parts()`는 자동 뷰 계산에도 호출될 수 있으므로 부수 효과 없이 작성합니다. 상태는 `this.conf`에 두고 새 설정은 `this.set({ ... })`으로 반환하세요. 표준 도형을 조합하면 기존 IR과 각 백엔드를 재사용할 수 있습니다. 독자적인 IR이 꼭 필요하면 [플러그인 가이드](../extend/PLUGIN.md)를 참조하세요.

## 6. 출력 선택

SVG와 PNG를 기준으로 예제를 조판했습니다. PNG에는 선택 의존성 `@resvg/resvg-js`가 필요합니다. CLI에서 PNG를 만들지 못하면 SVG는 유지되고 `manifest.json`의 `missingPNG`에 이름이 기록됩니다. TikZ와 Asymptote는 소스를 내보내며, 글꼴과 라벨 여백은 각 엔진에 따라 달라집니다. `toTikZSVG()`는 WASM을 사용합니다. JSXGraph HTML은 기본적으로 CDN에서 라이브러리를 읽으며 좌표를 정적으로 내보냅니다. 드래그할 때 분자 구조나 힘이 다시 계산되지는 않습니다.
