# Logos 0.6 권장 예제

각 파일은 의존성이 설치된 프로젝트에서 그대로 쓸 수 있는 스케치입니다. 예제를 가져올 때 파일을 쓰지 않도록 `figures`에 생성 함수를 담았습니다. 파일을 복사한 뒤 `logos render`에 넘기거나, 다른 코드에서 함수를 호출하세요.

```bash
# 저장소 루트, Node.js 24 이상
npm ci
npm run recommended
# 결과는 output/recommended/guide.html

# 한 장만, PNG는 두 배 크기로
node bin/logos.mjs render examples/recommended/03-incline.js --out output/lesson --scale 2
```

```js
import { figures } from './examples/recommended/08-water.js';

const [[name, draw]] = figures;
const ir = draw().compile();
const svg = ir.toSVG();
```

| 파일                               | 그림에서 볼 것                              | 코드를 바꿔 볼 부분                        |
| ---------------------------------- | ------------------------------------------- | ------------------------------------------ |
| [01 접선](01-tangent.js)           | 원 위의 점과 반지름, 직각                   | `point.polar`의 각도                       |
| [02 회전](02-rotation.js)          | 삼각형 두 개와 꼭짓점의 궤적                | `withAnchor`로 기준점 등록                 |
| [03 경사면](03-incline.js)         | 중력, 수직항력과 운동 마찰력                | 질량을 바꾸고 `perNewton`으로 축척 조절    |
| [04 벡터 합](04-force-sum.js)      | 3 N, 4 N의 직교 합력                        | 힘의 단위와 `resultant`                    |
| [05 용수철](05-spring.js)          | 10 cm 늘어난 용수철의 복원력                | `stiffness`를 두 배로 변경                 |
| [06 도르래](06-pulley.js)          | 줄이 바퀴와 만나는 두 점                    | 반지름에 따라 달라지는 추의 위치           |
| [07 단진자](07-pendulum.js)        | 평형점과 원호                               | `perMeter`와 `length`의 차이               |
| [08 물](08-water.js)               | 결합각과 비공유 전자쌍                      | 같은 모델에 `representation('lewis')` 적용 |
| [09 결합 차수](09-bonds.js)        | H₂, CO₂, N₂의 결합선과 전자쌍               | 분자별 `gap` 조정                          |
| [10 메탄올](10-custom-molecule.js) | 직접 정의한 원자와 결합                     | `pairs` 방향과 원자 좌표                   |
| [11 이등분선](11-bond-vectors.js)  | 두 O→H 단위벡터의 합                        | 원자 앵커로 벡터 구성                      |
| [12 대칭 신축](12-vibration.js)    | CO₂의 두 산소가 바깥으로 이동할 때의 복원력 | 같은 변위에 반대 방향의 화살표             |

그림에 사용한 가정과 단위는 [과학 도해 가이드](../../docs/guides/SCIENCE.md)에 정리했습니다. 11번의 화살표는 기하 벡터이며 12번은 상대적인 방향과 길이를 보여주는 모형입니다.
