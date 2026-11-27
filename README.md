# 조수 하루의 3차원 실험실 · EP.07 — X1 · X2 · X3가 열어 준 3차원

> 새 식구 이름이 x1, x2, x3라서 축 세 개가 떠올랐어요. 하숙집 400채를 그 공간에 찍고, 초파리·주판봇과 함께 **지도학습 다섯 장면**을 3D 좌표로 봅니다.

- 페이지: `index.html` (GitHub Pages, 한 파일)
- 진행: 조수 하루 · 초파리 연구원(의심 담당) · 주판봇(확신 담당), 미공개 식구 X1·X2·X3(실루엣)는 세 축의 주인으로 등장
- 질문: **정답이 붙은 점들로, 처음 보는 집의 값과 '비싼 집'을 맞힐 수 있을까?**

## 핵심 숫자 (처음 보는 100채 기준)

| 핵심 숫자 | 화면 값 | 재현 코드 원래 값 |
|---|---|---|
| 가장 가까운 평면 (선형회귀) R² | **0.862** | 0.862 (MSE 1374.097, 평평한 바닥 10032.292) |
| S자 언덕 (로지스틱 회귀, 기준 0.5) 맞힌 비율 | **0.880** | 0.88 |
| 나무 하나(끝까지) → 숲(100그루) 맞힌 비율 | **0.850 → 0.910** | 0.85 → 0.91 |

그 밖의 값: 평면 ŷ = 2.268·x1 − 4.151·x3 + 109.385 · 세 특성 평면 MSE 1360.107 · 예시 집 (120 m², 12년) z 1.099 → 0.750 · 기준 0.3/0.5/0.7에서 비싸다고 부른 집 40/32/25채(실제 30채) · 질문 두 개 나무 학습 0.853 · 처음 보는 집 0.890 · 끝까지 나무 상자 51개, 깊이 12, 학습 0.997 · 나무 수 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## 데이터

**랩타운 하숙집 · 예시 데이터** 400채 (학습 300 · 시험 100). 실제 시세가 아니라 `tools/experiment.py`가 시드 6으로 만든 값입니다.

| 열 | 뜻 | 범위 |
|---|---|---|
| x1 | 면적 (m²) | 40 ~ 160 |
| x2 | 방 수 | 1 ~ 5 (면적을 따라감) |
| x3 | 연식 (지은 지 몇 년) | 0 ~ 40 |
| y | 가격 (백만 원) | 24 ~ 512 |
| 비싼 집 | 가격 300 이상이면 1 | 전체의 0.318 |

가격 = 60 + 1.9·x1 + 12·x2 − 2.6·x3 + (10년 미만이면 70) + 잡음(표준편차 30). 새집 웃돈 때문에 경계가 곧은 선 하나로 다 맞지는 않습니다.

## 파트 (0번 만화 + 10개, 대사 40개: 하루 18 · 주판봇 13 · 초파리 9)

| # | 파트 | 장면 |
|---|---|---|
| 0 | 만화로 보는 상황 | 만화 4장 → 마지막 장에서 x1·x2·x3 축이 자라남 |
| 1 | 인트로: 이름표 셋, 축 셋 | **3D** X1·X2·X3 → 축 셋 → 400채 점구름, 결과 먼저 |
| 2 | 한 행은 한 점 | 장부 표 + **3D** (121, 4, 11) 점, 가격은 색 |
| 3 | 위쪽 축을 정답에게 | **3D** x2 자리에 가격 y가 올라감, 면적–방 수 산점도 |
| 4 | 가장 가까운 평면 (선형회귀) | **3D** 평면 + 잔차 막대, MSE 막대 |
| 5 | 예 · 아니오로 (로지스틱 회귀) | **3D** S자 언덕, 기준 판 0.5 → 0.3 → 0.7 |
| 6 | 질문으로 가르기 (결정나무) | **3D** 벽 두 장 → 상자 4개 → 끝까지 늘린 판정 |
| 7 | 숲의 투표 (랜덤포레스트) | **3D** 나무 세 그루 층 → 100그루 투표 높이, 나무 수 곡선 |
| 8 | 연표 (출처 · 역사) | **3D** 막대 연표 |
| 9 | 코드와 결과 | 결과 표, 코드 줄 강조 |
| 10 | 정리와 대가 | **3D** 점구름으로 돌아옴 |

끝 이벤트: 픽셀 색종이, 결과 카드 6장, X1·X2·X3가 차례로 튀어 올라 인사.

## 폴더

```
index.html                 완성 페이지
data/supervised_run.json   실험 기록 (시드 6, 두 번 실행해 같은 파일)
data/haru_lines.json       대사 · data/haru_exp.json 표정 키 · data/comic.json 만화 4장
data/sprites.json          캐릭터 팩 얼굴 (WebP data URI)
images/cover.webp · thumb_ep07.webp   표지 · 홈 썸네일 (Genspark 16비트 픽셀아트) · images/comic/ 만화 4장
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py · cover.py(예전 임시 표지 만들기)
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 이미지 프롬프트
```

다시 만들기: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

만화 그림을 넣으려면 `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9)를 넣고 `build_page.py`를 다시 실행합니다. 그림이 없으면 표지가 대신 보입니다.

## 출처

- 원작 아이디어: 고전 머신러닝 인포그래픽 카드 03~07/60 (지도학습 데이터셋 · 선형회귀 · 로지스틱 회귀 · 결정나무 · 랜덤포레스트, MindFrame Labs 표기). 원본 그림·숫자·로고는 쓰지 않았습니다.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (최소제곱)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- 그림: 캐릭터 팩 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0
