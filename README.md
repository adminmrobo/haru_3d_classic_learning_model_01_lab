**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 조수 하루의 3차원 실험실 · EP.07 — X1 · X2 · X3가 열어 준 3차원

> 새 식구 이름이 x1, x2, x3라서 축 세 개가 떠올랐어요. 하숙집 400채를 그 공간에 찍고, 초파리·주판봇과 함께 **지도학습 다섯 장면**을 3D 좌표로 봅니다.

- 페이지: `index.html` (GitHub Pages, 한 파일)
- 진행: 조수 하루 · 초파리 연구원(의심 담당) · 주판봇(확신 담당), 미공개 식구 X1·X2·X3(실루엣)는 세 축의 주인으로 등장
- 질문: **정답이 붙은 점들로, 처음 보는 집의 값과 '비싼 집'을 맞힐 수 있을까?**

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `index.html` | [바로 보기](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [바로 보기](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [바로 보기](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [바로 보기](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [바로 보기](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [바로 보기](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [바로 보기](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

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

---

<a id="en"></a>

# Assistant Haru's 3D Lab · EP.07 — The 3D World Opened by X1 · X2 · X3

> The new members' names are x1, x2, x3, so three axes came to mind. We plot 400 boarding houses in that space and, together with the Fruit Fly Researcher and AbaBot, look at **five scenes of supervised learning** as 3D coordinates.

- Page: `index.html` (GitHub Pages, one file)
- Cast: Assistant Haru · Fruit Fly Researcher (doubt) · AbaBot (certainty); the unrevealed members X1·X2·X3 (silhouettes) appear as owners of the three axes
- Question: **With points that have answers attached, can we predict the value of an unseen house and whether it is 'expensive'?**

## Language

This series is available in the Korean original and six foreign-language editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered by the browser.
- Auto-switch: when you first visit the Korean page, if your browser language is supported, it switches to that language edition. If you open a translated address, it opens as is.
- Add `?lang=en` to the end of the address to open directly in that language.
- Language edition files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Key numbers (based on the 100 unseen houses)

| Key numbers | On-screen value | Original value from the reproduction code |
|---|---|---|
| Closest plane (linear regression) R² | **0.862** | 0.862 (MSE 1374.097, flat floor 10032.292) |
| S-curve hill (logistic regression, threshold 0.5) hit rate | **0.880** | 0.88 |
| One tree (to the end) → forest (100 trees) hit rate | **0.850 → 0.910** | 0.85 → 0.91 |

Other values: plane ŷ = 2.268·x1 − 4.151·x3 + 109.385 · three-feature plane MSE 1360.107 · example house (120 m², 12 years) z 1.099 → 0.750 · houses called expensive at thresholds 0.3/0.5/0.7: 40/32/25 (actual 30) · two-question tree training 0.853 · unseen houses 0.890 · to-the-end tree 51 boxes, depth 12, training 0.997 · number of trees 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## Data

**Rap Town boarding houses · example data** 400 houses (300 training · 100 test). These are not actual market prices; they are values generated by `tools/experiment.py` with seed 6.

| Column | Meaning | Scope |
|---|---|---|
| x1 | Area (m²) | 40 ~ 160 |
| x2 | Number of rooms | 1 to 5 (follows the area) |
| x3 | Age (years since built) | 0 ~ 40 |
| y | Price (million won) | 24 ~ 512 |
| Expensive house | 1 if price is 300 or more | 0.318 of all houses |

Price = 60 + 1.9·x1 + 12·x2 − 2.6·x3 + (70 if under 10 years) + noise (standard deviation 30). Because of the new-home premium, a single straight boundary does not fit everything.

## Parts (comic 0 + 10 items, 40 lines: Haru 18 · AbaBot 13 · Fruit Fly 9)

| # | Part | Scene |
|---|---|---|
| 0 | The situation in comics | Four comic panels → in the last panel, the x1·x2·x3 axes grow |
| 1 | Intro: three name tags, three axes | **3D** X1·X2·X3 → three axes → 400-house point cloud, results first |
| 2 | One row is one point | Ledger table + **3D** (121, 4, 11) point, price as color |
| 3 | Give the vertical axis to the answer | **3D** price y rises onto the x2 position, area–rooms scatter plot |
| 4 | Closest plane (linear regression) | **3D** plane + residual bars, MSE bars |
| 5 | Yes or no (logistic regression) | **3D** S-curve hill, threshold panel 0.5 → 0.3 → 0.7 |
| 6 | Splitting with questions (decision tree) | **3D** two walls → 4 boxes → verdict from asking to the end |
| 7 | Forest vote (random forest) | **3D** layers of three trees → 100-tree vote height, number-of-trees curve |
| 8 | Timeline (sources · history) | **3D** bar timeline |
| 9 | Code and results | Results table, code line highlighted |
| 10 | Summary and trade-offs | **3D** back to the point cloud |

Ending event: pixel confetti, six result cards, and X1·X2·X3 jump up in turn to greet.

## Folder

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

To rebuild: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

To add comic art, place `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9) and rerun `build_page.py`. Without the images, the cover is shown instead.

## Sources

- Original idea: Classical machine learning infographic cards 03–07/60 (supervised learning dataset · linear regression · logistic regression · decision tree · random forest, credited to MindFrame Labs). The original drawings and numbers were not used.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (least squares)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- Art: character pack [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 助手 Haru 的三维实验室 · EP.07 — X1 · X2 · X3 打开的三维世界

> 新成员的名字是 x1、x2、x3，所以浮现出了三条轴。把寄宿屋 400 间标在那个空间里，与果蝇、算盘宝一起，以 3D 坐标观看**监督学习的五个场景**。

- 页面：`index.html`（GitHub Pages，单文件）
- 出场：助手 Haru · 果蝇研究员（负责质疑）· 算盘宝（负责确信），未公开的成员 X1·X2·X3（剪影）作为三条轴的主人出场
- 问题：**用带答案的点，能猜中未见过房子的价格和“贵房”吗？**

## 语言

本系列可以用韩语原版和 6 种外语版阅读。

- 选择方法：可在页面最上方菜单的 🌐 语言选择框或右下角 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次访问韩语页面时，如果浏览器语言是受支持的语言，会自动切换到该语言版本。通过译文地址访问时则直接打开。
- 在地址末尾加上 `?lang=en` 之类即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 核心数字（未见过的 100 间为基准）

| 核心数字 | 画面值 | 复现代码原始值 |
|---|---|---|
| 最近的平面（线性回归）R² | **0.862** | 0.862（MSE 1374.097，平坦底面 10032.292） |
| S 形山丘（逻辑回归，阈值 0.5）猜中比例 | **0.880** | 0.88 |
| 一棵树（一直到底）→ 森林（100 棵）猜中比例 | **0.850 → 0.910** | 0.85 → 0.91 |

其他值：平面 ŷ = 2.268·x1 − 4.151·x3 + 109.385 · 三特征平面 MSE 1360.107 · 示例房 (120 m²，12 年) z 1.099 → 0.750 · 阈值 0.3/0.5/0.7 时判为贵房 40/32/25 间（实际 30 间） · 两个问题的树 学习 0.853 · 未见过的房子 0.890 · 一直到底的树 51 个方块，深度 12，学习 0.997 · 树的数量 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## 数据

**Labtown 寄宿屋 · 示例数据** 400 间（学习 300 · 测试 100）。并非实际行情，而是 `tools/experiment.py` 以种子 6 生成的值。

| 列 | 含义 | 范围 |
|---|---|---|
| x1 | 面积 (m²) | 40 ~ 160 |
| x2 | 房间数 | 1 ~ 5（跟随面积） |
| x3 | 房龄（建成多少年） | 0 ~ 40 |
| y | 价格（百万韩元） | 24 ~ 512 |
| 贵房 | 价格 300 以上记为 1 | 占全部的 0.318 |

价格 = 60 + 1.9·x1 + 12·x2 − 2.6·x3 +（10 年以内加 70）+ 噪声（标准差 30）。因为新房溢价，边界并不能用一条直线全部划分。

## 段落（第 0 号漫画 + 10 段，台词 40 句：Haru 18 · 算盘宝 13 · 果蝇 9）

| # | 段落 | 场景 |
|---|---|---|
| 0 | 漫画看情况 | 漫画 4 张 → 最后一张中 x1·x2·x3 轴生长 |
| 1 | 开场：三个名牌，三条轴 | **3D** X1·X2·X3 → 三条轴 → 400 间点云，先看结果 |
| 2 | 一行就是一个点 | 账本表 + **3D**（121, 4, 11）点，价格用颜色 |
| 3 | 把上方的轴交给答案 | **3D** x2 位置升起价格 y，面积–房间数散点图 |
| 4 | 最近的平面（线性回归） | **3D** 平面 + 残差竖线，MSE 柱状图 |
| 5 | 用是 / 否来判断（逻辑回归） | **3D** S 形山丘，阈值面 0.5 → 0.3 → 0.7 |
| 6 | 用提问来划分（决策树） | **3D** 两堵墙 → 4 个方块 → 一直延伸的判定 |
| 7 | 森林的投票（随机森林） | **3D** 三棵树的层 → 100 棵树投票高度，树数量曲线 |
| 8 | 年表（出处 · 历史） | **3D** 柱状年表 |
| 9 | 代码与结果 | 结果表，代码行高亮 |
| 10 | 总结与代价 | **3D** 回到点云 |

结尾彩蛋：像素彩纸，结果卡片 6 张，X1·X2·X3 依次跳起打招呼。

## 文件夹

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

重新生成：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

要放入漫画图片，请放置 `images/comic/c1_lockers.webp`、`c2_ledger.webp`、`c3_idea.webp`、`c4_axes.webp`（16:9）并重新运行 `build_page.py`。没有图片时会显示封面。

## 出处

- 原创构思：经典机器学习信息图卡片 03~07/60（监督学习数据集 · 线性回归 · 逻辑回归 · 决策树 · 随机森林，MindFrame Labs 标注）。未使用原图的图形、数字或标志。
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805（最小二乘）
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- 插图：角色包 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# 助手ハルの3次元実験室・EP.07 — X1・X2・X3が開いてくれた3次元

> 新しい家族の名前がx1・x2・x3なので、軸が3本浮かびました。下宿400室をその空間に打ち、アバボットとショウジョウバエ研究員と一緒に**教師あり学習の5つの場面**を3D座標で見ます。

- ページ：`index.html`（GitHub Pages、1ファイル）
- 進行：助手ハル・ショウジョウバエ研究員（疑い役）・アバボット（確信役）。未公開の家族X1・X2・X3（シルエット）は3本の軸の持ち主として登場します。
- 問い：**正解の付いた点だけで、初めて見る家の値と「高い家」を当てられるだろうか？**

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方：画面最上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替：韓国語ページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版へ移動します。翻訳版のアドレスから入ればそのまま開きます。
- アドレスの末尾に `?lang=en` のように付ければ、その言語で直接開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 今すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 主要な数字（初めて見る100室基準）

| 主要な数字 | 画面の値 | 再現コードの元の値 |
|---|---|---|
| 最も近い平面（線形回帰）R² | **0.862** | 0.862（MSE 1374.097、平らな床 10032.292） |
| S字の丘（ロジスティック回帰、基準0.5）当たる割合 | **0.880** | 0.88 |
| 木1本（最後まで）→ 森（100本）当たる割合 | **0.850 → 0.910** | 0.85 → 0.91 |

その他の値：平面 ŷ = 2.268·x1 − 4.151·x3 + 109.385・3特徴の平面MSE 1360.107・例の家（120 m²、12年）z 1.099 → 0.750・基準0.3/0.5/0.7で高いと呼んだ家 40/32/25室（実際は30室）・質問2つの木 学習0.853・初めて見る家0.890・最後までの木 箱51個、深さ12、学習0.997・木の数1・3・10・30・100 → 0.850・0.870・0.890・0.900・0.910

## データ

**ラボタウン下宿・サンプルデータ** 400室（学習300・試験100）。実際の相場ではなく、`tools/experiment.py` がシード6で作った値です。

| 列 | 意味 | 範囲 |
|---|---|---|
| x1 | 面積 (m²) | 40 ~ 160 |
| x2 | 部屋数 | 1〜5（面積に沿って増える） |
| x3 | 築年数（建ててから何年か） | 0 ~ 40 |
| y | 価格（百万ウォン） | 24 ~ 512 |
| 高い家 | 価格300以上なら1 | 全体の0.318 |

価格 = 60 + 1.9·x1 + 12·x2 − 2.6·x3 +（築10年未満なら70）+ ノイズ（標準偏差30）。新築のプレミアムがあるので、境界が1本の直線ですべて当たるわけではありません。

## パート（0番の漫画 + 10個、せりふ40：ハル18・アバボット13・ショウジョウバエ9）

| # | パート | 場面 |
|---|---|---|
| 0 | 漫画で見る状況 | 漫画4枚 → 最後の1枚でx1・x2・x3の軸が伸びる |
| 1 | 導入：名札3つ、軸3本 | **3D** X1・X2・X3 → 軸3本 → 400室の点の雲、結果を先に |
| 2 | 1行は1点 | 帳簿の表 + **3D** (121, 4, 11) の点、価格は色 |
| 3 | 上の軸を正解へ | **3D** x2の位置に価格yが上がる、面積と部屋数の散布図 |
| 4 | 最も近い平面（線形回帰） | **3D** 平面 + 残差の棒、MSEの棒 |
| 5 | はい・いいえで（ロジスティック回帰） | **3D** S字の丘、基準の板 0.5 → 0.3 → 0.7 |
| 6 | 質問で分ける（決定木） | **3D** 壁2枚 → 箱4個 → 最後まで増やした判定 |
| 7 | 森の投票（ランダムフォレスト） | **3D** 木3本の層 → 100本の投票の高さ、木の数の曲線 |
| 8 | 年表（出典・歴史） | **3D** 棒の年表 |
| 9 | コードと結果 | 結果の表、コード行を強調 |
| 10 | まとめと代償 | **3D** 点の雲に戻る |

エンディング：ドット絵の紙吹雪、結果カード6枚、X1・X2・X3が順番に跳ねて挨拶。

## フォルダ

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

作り直し：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

漫画の絵を入れるには `images/comic/c1_lockers.webp`、`c2_ledger.webp`、`c3_idea.webp`、`c4_axes.webp`（16:9）を置いて `build_page.py` を再実行します。絵がない場合は表紙が代わりに出ます。

## 出典

- 原案：古典機械学習インフォグラフィックカード03〜07/60（教師ありデータセット・線形回帰・ロジスティック回帰・決定木・ランダムフォレスト、MindFrame Labs表記）。原図の絵・数字・ロゴは使っていません。
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805（最小二乗法）
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- 絵：キャラクターパック [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Yordamchi Haru 3D laboratoriyasi · EP.07 — X1 · X2 · X3 ochgan 3D

> Yangi oila aʼzolari nomi x1, x2, x3 boʻlgani uchun uchta oʻq tasavvur qilindi. 400 ta uyni shu fazoga joylab, Meva pashshasi va AbaBot bilan **nazoratli oʻrganishning besh sahnasini** 3D koordinatalarda koʻramiz.

- Sahifa: `index.html` (GitHub Pages, bitta fayl)
- Ishtirokchilar: yordamchi Haru · Meva pashshasi tadqiqotchisi (shubha boʻyicha) · AbaBot (ishonch boʻyicha), noma'lum oila aʼzolari X1·X2·X3 (silueti) uch oʻqning egasi sifatida chiqadi
- Savol: **javobi yozilgan nuqtalar bilan koʻrinmagan uyning narxini va «qimmat uy»ni topish mumkinmi?**

## Til

Bu seriya koreys asl nusxasi va 6 ta chet el tilidagi nashrda koʻrish mumkin.

- Tanlash: sahifa yuqoridagi menyudagi 🌐 til tanlovchi yoki pastki oʻng burchakdagi 🌐 bannerdan tanlanadi. Tanlangan til brauzerda saqlanadi.
- Avtomatik oʻtish: koreys sahifasiga birinchi marta kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa oʻsha tildagi nashrga oʻtiladi. Tarjima manzili bilan kirilsa, oʻsha joyda ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, oʻsha tilda darhol ochiladi.
- Tilli nashr fayllari `nom.tilkodi.html` koʻrinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy raqamlar (koʻrinmagan 100 uy boʻyicha)

| Asosiy raqamlar | Ekrandagi qiymat | Takrorlash kodidagi asl qiymat |
|---|---|---|
| Eng yaqin tekislik (chiziqli regressiya) R² | **0.862** | 0.862 (MSE 1374.097, tekis tag 10032.292) |
| S-tepalik (logistik regressiya, chegara 0.5) toʻgʻri ulushi | **0.880** | 0.88 |
| Bitta daraxt (oxirigacha) → oʻrmon (100 daraxt) toʻgʻri ulushi | **0.850 → 0.910** | 0.85 → 0.91 |

Boshqa qiymatlar: tekislik ŷ = 2.268·x1 − 4.151·x3 + 109.385 · uch xususiyatli tekislik MSE 1360.107 · namunaviy uy (120 m², 12 yil) z 1.099 → 0.750 · chegara 0.3/0.5/0.7 da qimmat deb atalgan uylar 40/32/25 (haqiqiy 30) · ikki savollik daraxt oʻquvda 0.853 · koʻrinmagan uyda 0.890 · oxirigacha daraxt 51 quti, chuqurlik 12, oʻquv 0.997 · daraxt soni 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## Maʼlumot

**Ranglar uyi qoʻnoqxonasi · namunaviy maʼlumot** 400 uy (oʻquv 300 · sinov 100). Haqiqiy narx emas, `tools/experiment.py` urugʻ 6 bilan yaratgan qiymatlar.

| Ustun | Maʼnosi | Qamrov |
|---|---|---|
| x1 | Maydon (m²) | 40 ~ 160 |
| x2 | Xonalar soni | 1 ~ 5 (maydonga ergashadi) |
| x3 | Yosh (necha yil boʻldi) | 0 ~ 40 |
| y | Narx (million won) | 24 ~ 512 |
| Qimmat uy | Narx 300 yoki undan yuqori boʻlsa 1 | Jami ulushi 0.318 |

Narx = 60 + 1.9·x1 + 12·x2 − 2.6·x3 + (10 yildan kam boʻlsa 70) + shovqin (ogʻish 30). Yangi uy ustamasi tufayli chegara bitta toʻgʻri chiziq bilan hammasini toʻgʻri ajratmaydi.

## Qismlar (0-komiks + 10 ta, 40 replika: Haru 18 · AbaBot 13 · Meva pashshasi 9)

| # | Qism | Sahna |
|---|---|---|
| 0 | Komikslarda vaziyat | 4 komiks → oxirgi kadrda x1·x2·x3 oʻqlari oʻsadi |
| 1 | Kirish: belgi uchta, oʻq uchta | **3D** X1·X2·X3 → oʻqlar uchta → 400 nuqta bulutı, avval natija |
| 2 | Bir qator — bir nuqta | Daftar jadvali + **3D** (121, 4, 11) nuqta, narx rangda |
| 3 | Yuqori oʻqni javobga bering | **3D** x2 oʻrniga narx y koʻtariladi, maydon–xonalar soni tarqalish grafigi |
| 4 | Eng yaqin tekislik (chiziqli regressiya) | **3D** tekislik + qoldiq chiziqlari, MSE ustunlari |
| 5 | Ha · yoʻq bilan (logistik regressiya) | **3D** S-tepalik, chegara taxtasi 0.5 → 0.3 → 0.7 |
| 6 | Savollar bilan ajratish (qaror daraxti) | **3D** ikki devor → 4 ta quti → oxirigacha choʻzilgan hukm |
| 7 | Oʻrmon ovozi (tasodifiy oʻrmon) | **3D** uchta daraxt qavati → 100 daraxt ovozi balandligi, daraxt soni egri chizigʻi |
| 8 | Tarix (manbalar · tarix) | **3D** ustunli tarix chizigʻi |
| 9 | Kod va natija | Natijalar jadvali, kod qatori ajratib koʻrsatiladi |
| 10 | Xulosa va narx | **3D** nuqtalar buluti qaytadi |

Yakuniy hodisa: piksel qogʻoz parchalari, 6 ta natija kartasi, X1·X2·X3 navbat bilan sakrab chiqib salom beradi.

## Papka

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

Qayta yaratish: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Komiks rasmlarini qoʻshish uchun `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9) ni joylang va `build_page.py` ni qayta ishga tushiring. Rasm boʻlmasa muqova koʻrinadi.

## Manba

- Asl gʻoya: klassik mashinaviy oʻrganish infografika kartalari 03~07/60 (nazoratli oʻrganish maʼlumotlari · chiziqli regressiya · logistik regressiya · qaror daraxti · tasodifiy oʻrmon, MindFrame Labs belgisi bilan). Asl rasm, raqam va logotiplar ishlatilmagan.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (eng kichik kvadratlar)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- Rasmlar: personaj toʻplami [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# Трёхмерная лаборатория ассистента Хару · Эп. 07 — Трёхмерный мир, который открыли X1 · X2 · X3

> Имена новых членов семьи — x1, x2, x3, поэтому появились три оси. Размещаем 400 квартир пансиона в этом пространстве и вместе с Дрозофилой и АбаБотом смотрим **пять сцен обучения с учителем** в 3D-координатах.

- Страница: `index.html` (GitHub Pages, один файл)
- Участники: ассистент Хару · Дрозофила-исследователь (отвечает за сомнения) · АбаБот (отвечает за уверенность); новые члены семьи X1·X2·X3 (силуэты) появляются как хозяева трёх осей.
- Вопрос: **можно ли по точкам с ответами угадать значение квартиры, которую видим впервые, и то, дорогая ли она?**

## Язык

Этот сериал доступен на корейском языке (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню — список 🌐 языка, или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом входе на корейскую страницу, если язык браузера поддерживается, открывается версия на нём. Если вы пришли по адресу перевода, он откроется сразу.
- Добавьте в конец адреса, например, `?lang=en`, и страница откроется сразу на этом языке.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Ключевые числа (на 100 квартирах, которые видим впервые)

| Ключевые числа | Значение на экране | Исходное значение из воспроизводимого кода |
|---|---|---|
| Ближайшая плоскость (линейная регрессия) R² | **0.862** | 0.862 (MSE 1374.097, плоский пол 10032.292) |
| S-образный холм (логистическая регрессия, порог 0,5) доля угаданных | **0.880** | 0.88 |
| Одно дерево (до конца) → лес (100 деревьев) доля угаданных | **0.850 → 0.910** | 0.85 → 0.91 |

Прочие значения: плоскость ŷ = 2.268·x1 − 4.151·x3 + 109.385 · MSE плоскости по трём признакам 1360.107 · пример дома (120 м², 12 лет) z 1.099 → 0.750 · при пороге 0.3/0.5/0.7 дорогими названы 40/32/25 домов (на самом деле 30) · дерево по двум вопросам: обучение 0.853 · незнакомые дома 0.890 · дерево до конца: 51 коробка, глубина 12, обучение 0.997 · число деревьев 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## данные

**Пример данных пансиона Лаптаун** — 400 квартир (обучение 300 · проверка 100). Это не реальные цены; значения созданы `tools/experiment.py` с seed 6.

| Столбец | Смысл | Объём |
|---|---|---|
| x1 | Площадь (м²) | 40 ~ 160 |
| x2 | Число комнат | 1 ~ 5 (растёт вместе с площадью) |
| x3 | Возраст (сколько лет зданию) | 0 ~ 40 |
| y | Цена (млн вон) | 24 ~ 512 |
| Дорогая квартира | Цена 300 и выше — 1 | 0.318 от целого |

Цена = 60 + 1,9·x1 + 12·x2 − 2,6·x3 + (если возраст меньше 10 лет, +70) + шум (стандартное отклонение 30). Из-за надбавки за новые дома граница не описывается одной прямой.

## Части (комикс 0 + 10 частей, 40 реплик: Хару 18 · АбаБот 13 · Дрозофила 9)

| # | Часть | Сцена |
|---|---|---|
| 0 | Ситуация в комиксе | Комикс из 4 кадров → в последнем кадре растут оси x1·x2·x3 |
| 1 | Вступление: три бирки, три оси | **3D** X1·X2·X3 → три оси → облако из 400 точек, сначала результат |
| 2 | Одна строка — одна точка | Таблица журнала + **3D** точка (121, 4, 11), цена — цветом |
| 3 | Верхнюю ось — ответу | **3D** на месте x2 поднимается ответ y, диаграмма площадь–число комнат |
| 4 | Ближайшая плоскость (линейная регрессия) | **3D** плоскость + палочки остатков, столбцы MSE |
| 5 | Да · нет (логистическая регрессия) | **3D** S-образный холм, пороговая плоскость 0,5 → 0,3 → 0,7 |
| 6 | Разделение вопросами (решающее дерево) | **3D** две стены → 4 коробки → при продолжении до конца |
| 7 | Голосование леса (случайный лес) | **3D** слои трёх деревьев → высота голосования 100 деревьев, кривая по числу деревьев |
| 8 | Хронология (источники · история) | **3D** столбцовая хронология |
| 9 | Код и результаты | Таблица результатов, подсветка строк кода |
| 10 | Итоги и цена | **3D** возврат к облаку точек |

Финальный эффект: пиксельное конфетти, 6 карточек результатов, X1·X2·X3 по очереди подпрыгивают и прощаются.

## Папка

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

Пересборка: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Чтобы добавить рисунки комикса, положите `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9) и запустите `build_page.py` снова. Если рисунков нет, вместо них показывается обложка.

## Источник

- Идея оригинала: карточка 03–07/60 инфографики по классическому машинному обучению (наборы данных для обучения с учителем · линейная регрессия · логистическая регрессия · решающее дерево · случайный лес, обозначение MindFrame Labs). Оригинальные рисунки и цифры не использованы.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (метод наименьших квадратов)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- Рисунки: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm 3 chiều của trợ lý Haru · EP.07 — Không gian 3 chiều do X1 · X2 · X3 mở ra

> Vì tên thành viên mới là x1, x2, x3 nên ba trục hiện ra. Rải 400 căn nhà trọ vào không gian đó, cùng Ruồi giấm và AbaBot xem **năm cảnh học có giám sát** dưới dạng tọa độ 3D.

- Trang: `index.html` (GitHub Pages, một tệp)
- Nhân vật: trợ lý Haru · Nhà nghiên cứu Ruồi giấm (phụ trách hoài nghi) · AbaBot (phụ trách tin chắc), thành viên bí mật X1·X2·X3 (bóng đen) xuất hiện làm chủ ba trục
- Câu hỏi: **Từ các điểm có đáp án, có thể đoán giá và 'nhà đắt' của căn chưa từng thấy không?**

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản dịch.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự chuyển: lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Con số chính (trên 100 căn chưa thấy)

| Con số chính | Giá trị trên màn hình | Giá trị gốc của mã tái hiện |
|---|---|---|
| Mặt phẳng gần nhất (hồi quy tuyến tính) R² | **0.862** | 0.862 (MSE 1374.097, nền phẳng 10032.292) |
| Đồi chữ S (hồi quy logistic, ngưỡng 0.5) tỷ lệ đúng | **0.880** | 0.88 |
| Một cây (đến cùng) → rừng (100 cây) tỷ lệ đúng | **0.850 → 0.910** | 0.85 → 0.91 |

Các giá trị khác: mặt phẳng ŷ = 2.268·x1 − 4.151·x3 + 109.385 · MSE mặt phẳng ba đặc trưng 1360.107 · căn ví dụ (120 m², 12 năm) z 1.099 → 0.750 · số nhà gọi là đắt ở ngưỡng 0.3/0.5/0.7 là 40/32/25 căn (thực tế 30) · cây hai câu hỏi học 0.853 · chưa thấy 0.890 · cây đến cùng 51 hộp, sâu 12, học 0.997 · số cây 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## Dữ liệu

**Dữ liệu ví dụ nhà trọ Lab Town** 400 căn (học 300 · thi 100). Không phải giá thị trường thật mà là giá trị do `tools/experiment.py` tạo với seed 6.

| Cột | Ý nghĩa | Phạm vi |
|---|---|---|
| x1 | Diện tích (m²) | 40 ~ 160 |
| x2 | Số phòng | 1 ~ 5 (đi theo diện tích) |
| x3 | Năm xây (đã xây bao nhiêu năm) | 0 ~ 40 |
| y | Giá (triệu won) | 24 ~ 512 |
| Nhà đắt | Giá từ 300 trở lên là 1 | 0.318 tổng số |

Giá = 60 + 1.9·x1 + 12·x2 − 2.6·x3 + (dưới 10 năm thì +70) + nhiễu (độ lệch chuẩn 30). Do phí cao cấp của nhà mới, ranh giới không khớp hết bằng một đường thẳng.

## Phần (truyện tranh 0 + 10 phần, 40 lời thoại: Haru 18 · AbaBot 13 · Ruồi giấm 9)

| # | Phần | Cảnh |
|---|---|---|
| 0 | Tình huống qua truyện tranh | Truyện tranh 4 tranh → tranh cuối trục x1·x2·x3 mọc ra |
| 1 | Mở đầu: ba thẻ tên, ba trục | **3D** X1·X2·X3 → ba trục → đám mây 400 căn, kết quả trước |
| 2 | Một hàng là một điểm | Bảng sổ + **3D** điểm (121, 4, 11), giá bằng màu |
| 3 | Trục trên dành cho đáp án | **3D** giá y nhảy lên vị trí x2, biểu đồ phân tán diện tích–số phòng |
| 4 | Mặt phẳng gần nhất (hồi quy tuyến tính) | **3D** mặt phẳng + thanh phần dư, cột MSE |
| 5 | Có hay không bằng (hồi quy logistic) | **3D** đồi chữ S, bảng ngưỡng 0.5 → 0.3 → 0.7 |
| 6 | Chia bằng câu hỏi (cây quyết định) | **3D** hai bức tường → 4 hộp → phán đoán khi kéo đến cùng |
| 7 | Bỏ phiếu của rừng (rừng ngẫu nhiên) | **3D** ba tầng cây → cột bỏ phiếu 100 cây, đường số cây |
| 8 | Dòng thời gian (nguồn · lịch sử) | **3D** dòng thời gian dạng cột |
| 9 | Mã và kết quả | Bảng kết quả, đánh dấu dòng mã |
| 10 | Tổng kết và cái giá | **3D** quay về đám mây điểm |

Sự kiện kết thúc: giấy màu pixel, 6 thẻ kết quả, X1·X2·X3 lần lượt nhảy lên chào.

## Thư mục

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

Tạo lại: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Để thêm tranh truyện, đặt `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9) rồi chạy lại `build_page.py`. Nếu thiếu tranh, ảnh bìa sẽ hiện thay.

## Nguồn

- Ý tưởng gốc: thẻ infographic học máy cổ điển 03~07/60 (tập dữ liệu học có giám sát · hồi quy tuyến tính · hồi quy logistic · cây quyết định · rừng ngẫu nhiên, ghi công MindFrame Labs). Không dùng hình, số hay logo gốc.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (bình phương tối thiểu)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- Hình: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Assistant Haru's 3D Lab · EP.07 — The 3D World Opened by X1 · X2 · X3

> The new members' names are x1, x2, x3, so three axes came to mind. We plot 400 boarding houses in that space and, together with the Fruit Fly Researcher and AbaBot, look at **five scenes of supervised learning** as 3D coordinates.

- Page: `index.html` (GitHub Pages, one file)
- Cast: Assistant Haru · Fruit Fly Researcher (doubt) · AbaBot (certainty); the unrevealed members X1·X2·X3 (silhouettes) appear as owners of the three axes
- Question: **With points that have answers attached, can we predict the value of an unseen house and whether it is 'expensive'?**

## Language

This series is available in the Korean original and six foreign-language editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered by the browser.
- Auto-switch: when you first visit the Korean page, if your browser language is supported, it switches to that language edition. If you open a translated address, it opens as is.
- Add `?lang=en` to the end of the address to open directly in that language.
- Language edition files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Key numbers (based on the 100 unseen houses)

| Key numbers | On-screen value | Original value from the reproduction code |
|---|---|---|
| Closest plane (linear regression) R² | **0.862** | 0.862 (MSE 1374.097, flat floor 10032.292) |
| S-curve hill (logistic regression, threshold 0.5) hit rate | **0.880** | 0.88 |
| One tree (to the end) → forest (100 trees) hit rate | **0.850 → 0.910** | 0.85 → 0.91 |

Other values: plane ŷ = 2.268·x1 − 4.151·x3 + 109.385 · three-feature plane MSE 1360.107 · example house (120 m², 12 years) z 1.099 → 0.750 · houses called expensive at thresholds 0.3/0.5/0.7: 40/32/25 (actual 30) · two-question tree training 0.853 · unseen houses 0.890 · to-the-end tree 51 boxes, depth 12, training 0.997 · number of trees 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## Data

**Rap Town boarding houses · example data** 400 houses (300 training · 100 test). These are not actual market prices; they are values generated by `tools/experiment.py` with seed 6.

| Column | Meaning | Scope |
|---|---|---|
| x1 | Area (m²) | 40 ~ 160 |
| x2 | Number of rooms | 1 to 5 (follows the area) |
| x3 | Age (years since built) | 0 ~ 40 |
| y | Price (million won) | 24 ~ 512 |
| Expensive house | 1 if price is 300 or more | 0.318 of all houses |

Price = 60 + 1.9·x1 + 12·x2 − 2.6·x3 + (70 if under 10 years) + noise (standard deviation 30). Because of the new-home premium, a single straight boundary does not fit everything.

## Parts (comic 0 + 10 items, 40 lines: Haru 18 · AbaBot 13 · Fruit Fly 9)

| # | Part | Scene |
|---|---|---|
| 0 | The situation in comics | Four comic panels → in the last panel, the x1·x2·x3 axes grow |
| 1 | Intro: three name tags, three axes | **3D** X1·X2·X3 → three axes → 400-house point cloud, results first |
| 2 | One row is one point | Ledger table + **3D** (121, 4, 11) point, price as color |
| 3 | Give the vertical axis to the answer | **3D** price y rises onto the x2 position, area–rooms scatter plot |
| 4 | Closest plane (linear regression) | **3D** plane + residual bars, MSE bars |
| 5 | Yes or no (logistic regression) | **3D** S-curve hill, threshold panel 0.5 → 0.3 → 0.7 |
| 6 | Splitting with questions (decision tree) | **3D** two walls → 4 boxes → verdict from asking to the end |
| 7 | Forest vote (random forest) | **3D** layers of three trees → 100-tree vote height, number-of-trees curve |
| 8 | Timeline (sources · history) | **3D** bar timeline |
| 9 | Code and results | Results table, code line highlighted |
| 10 | Summary and trade-offs | **3D** back to the point cloud |

Ending event: pixel confetti, six result cards, and X1·X2·X3 jump up in turn to greet.

## Folder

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

To rebuild: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

To add comic art, place `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9) and rerun `build_page.py`. Without the images, the cover is shown instead.

## Sources

- Original idea: Classical machine learning infographic cards 03–07/60 (supervised learning dataset · linear regression · logistic regression · decision tree · random forest, credited to MindFrame Labs). The original drawings and numbers were not used.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (least squares)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- Art: character pack [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

# Assistant Haru's 3D Lab · EP.07 — The 3D World Opened by X1 · X2 · X3

> The new members' names are x1, x2, x3, so three axes came to mind. We plot 400 boarding houses in that space and, together with the Fruit Fly Researcher and AbaBot, look at **five scenes of supervised learning** as 3D coordinates.

- Page: `index.html` (GitHub Pages, one file)
- Cast: Assistant Haru · Fruit Fly Researcher (doubt) · AbaBot (certainty); the unrevealed members X1·X2·X3 (silhouettes) appear as owners of the three axes
- Question: **With points that have answers attached, can we predict the value of an unseen house and whether it is 'expensive'?**

## Language

This series is available in the Korean original and six foreign-language editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered by the browser.
- Auto-switch: when you first visit the Korean page, if your browser language is supported, it switches to that language edition. If you open a translated address, it opens as is.
- Add `?lang=en` to the end of the address to open directly in that language.
- Language edition files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Key numbers (based on the 100 unseen houses)

| Key numbers | On-screen value | Original value from the reproduction code |
|---|---|---|
| Closest plane (linear regression) R² | **0.862** | 0.862 (MSE 1374.097, flat floor 10032.292) |
| S-curve hill (logistic regression, threshold 0.5) hit rate | **0.880** | 0.88 |
| One tree (to the end) → forest (100 trees) hit rate | **0.850 → 0.910** | 0.85 → 0.91 |

Other values: plane ŷ = 2.268·x1 − 4.151·x3 + 109.385 · three-feature plane MSE 1360.107 · example house (120 m², 12 years) z 1.099 → 0.750 · houses called expensive at thresholds 0.3/0.5/0.7: 40/32/25 (actual 30) · two-question tree training 0.853 · unseen houses 0.890 · to-the-end tree 51 boxes, depth 12, training 0.997 · number of trees 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## Data

**Rap Town boarding houses · example data** 400 houses (300 training · 100 test). These are not actual market prices; they are values generated by `tools/experiment.py` with seed 6.

| Column | Meaning | Scope |
|---|---|---|
| x1 | Area (m²) | 40 ~ 160 |
| x2 | Number of rooms | 1 to 5 (follows the area) |
| x3 | Age (years since built) | 0 ~ 40 |
| y | Price (million won) | 24 ~ 512 |
| Expensive house | 1 if price is 300 or more | 0.318 of all houses |

Price = 60 + 1.9·x1 + 12·x2 − 2.6·x3 + (70 if under 10 years) + noise (standard deviation 30). Because of the new-home premium, a single straight boundary does not fit everything.

## Parts (comic 0 + 10 items, 40 lines: Haru 18 · AbaBot 13 · Fruit Fly 9)

| # | Part | Scene |
|---|---|---|
| 0 | The situation in comics | Four comic panels → in the last panel, the x1·x2·x3 axes grow |
| 1 | Intro: three name tags, three axes | **3D** X1·X2·X3 → three axes → 400-house point cloud, results first |
| 2 | One row is one point | Ledger table + **3D** (121, 4, 11) point, price as color |
| 3 | Give the vertical axis to the answer | **3D** price y rises onto the x2 position, area–rooms scatter plot |
| 4 | Closest plane (linear regression) | **3D** plane + residual bars, MSE bars |
| 5 | Yes or no (logistic regression) | **3D** S-curve hill, threshold panel 0.5 → 0.3 → 0.7 |
| 6 | Splitting with questions (decision tree) | **3D** two walls → 4 boxes → verdict from asking to the end |
| 7 | Forest vote (random forest) | **3D** layers of three trees → 100-tree vote height, number-of-trees curve |
| 8 | Timeline (sources · history) | **3D** bar timeline |
| 9 | Code and results | Results table, code line highlighted |
| 10 | Summary and trade-offs | **3D** back to the point cloud |

Ending event: pixel confetti, six result cards, and X1·X2·X3 jump up in turn to greet.

## Folder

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

To rebuild: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

To add comic art, place `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9) and rerun `build_page.py`. Without the images, the cover is shown instead.

## Sources

- Original idea: Classical machine learning infographic cards 03–07/60 (supervised learning dataset · linear regression · logistic regression · decision tree · random forest, credited to MindFrame Labs). The original drawings and numbers were not used.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (least squares)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- Art: character pack [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 助手 Haru 的三维实验室 · EP.07 — X1 · X2 · X3 打开的三维世界

> 新成员的名字是 x1、x2、x3，所以浮现出了三条轴。把寄宿屋 400 间标在那个空间里，与果蝇、算盘宝一起，以 3D 坐标观看**监督学习的五个场景**。

- 页面：`index.html`（GitHub Pages，单文件）
- 出场：助手 Haru · 果蝇研究员（负责质疑）· 算盘宝（负责确信），未公开的成员 X1·X2·X3（剪影）作为三条轴的主人出场
- 问题：**用带答案的点，能猜中未见过房子的价格和“贵房”吗？**

## 语言

本系列可以用韩语原版和 6 种外语版阅读。

- 选择方法：可在页面最上方菜单的 🌐 语言选择框或右下角 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次访问韩语页面时，如果浏览器语言是受支持的语言，会自动切换到该语言版本。通过译文地址访问时则直接打开。
- 在地址末尾加上 `?lang=en` 之类即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 核心数字（未见过的 100 间为基准）

| 核心数字 | 画面值 | 复现代码原始值 |
|---|---|---|
| 最近的平面（线性回归）R² | **0.862** | 0.862（MSE 1374.097，平坦底面 10032.292） |
| S 形山丘（逻辑回归，阈值 0.5）猜中比例 | **0.880** | 0.88 |
| 一棵树（一直到底）→ 森林（100 棵）猜中比例 | **0.850 → 0.910** | 0.85 → 0.91 |

其他值：平面 ŷ = 2.268·x1 − 4.151·x3 + 109.385 · 三特征平面 MSE 1360.107 · 示例房 (120 m²，12 年) z 1.099 → 0.750 · 阈值 0.3/0.5/0.7 时判为贵房 40/32/25 间（实际 30 间） · 两个问题的树 学习 0.853 · 未见过的房子 0.890 · 一直到底的树 51 个方块，深度 12，学习 0.997 · 树的数量 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## 数据

**Labtown 寄宿屋 · 示例数据** 400 间（学习 300 · 测试 100）。并非实际行情，而是 `tools/experiment.py` 以种子 6 生成的值。

| 列 | 含义 | 范围 |
|---|---|---|
| x1 | 面积 (m²) | 40 ~ 160 |
| x2 | 房间数 | 1 ~ 5（跟随面积） |
| x3 | 房龄（建成多少年） | 0 ~ 40 |
| y | 价格（百万韩元） | 24 ~ 512 |
| 贵房 | 价格 300 以上记为 1 | 占全部的 0.318 |

价格 = 60 + 1.9·x1 + 12·x2 − 2.6·x3 +（10 年以内加 70）+ 噪声（标准差 30）。因为新房溢价，边界并不能用一条直线全部划分。

## 段落（第 0 号漫画 + 10 段，台词 40 句：Haru 18 · 算盘宝 13 · 果蝇 9）

| # | 段落 | 场景 |
|---|---|---|
| 0 | 漫画看情况 | 漫画 4 张 → 最后一张中 x1·x2·x3 轴生长 |
| 1 | 开场：三个名牌，三条轴 | **3D** X1·X2·X3 → 三条轴 → 400 间点云，先看结果 |
| 2 | 一行就是一个点 | 账本表 + **3D**（121, 4, 11）点，价格用颜色 |
| 3 | 把上方的轴交给答案 | **3D** x2 位置升起价格 y，面积–房间数散点图 |
| 4 | 最近的平面（线性回归） | **3D** 平面 + 残差竖线，MSE 柱状图 |
| 5 | 用是 / 否来判断（逻辑回归） | **3D** S 形山丘，阈值面 0.5 → 0.3 → 0.7 |
| 6 | 用提问来划分（决策树） | **3D** 两堵墙 → 4 个方块 → 一直延伸的判定 |
| 7 | 森林的投票（随机森林） | **3D** 三棵树的层 → 100 棵树投票高度，树数量曲线 |
| 8 | 年表（出处 · 历史） | **3D** 柱状年表 |
| 9 | 代码与结果 | 结果表，代码行高亮 |
| 10 | 总结与代价 | **3D** 回到点云 |

结尾彩蛋：像素彩纸，结果卡片 6 张，X1·X2·X3 依次跳起打招呼。

## 文件夹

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

重新生成：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

要放入漫画图片，请放置 `images/comic/c1_lockers.webp`、`c2_ledger.webp`、`c3_idea.webp`、`c4_axes.webp`（16:9）并重新运行 `build_page.py`。没有图片时会显示封面。

## 出处

- 原创构思：经典机器学习信息图卡片 03~07/60（监督学习数据集 · 线性回归 · 逻辑回归 · 决策树 · 随机森林，MindFrame Labs 标注）。未使用原图的图形、数字或标志。
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805（最小二乘）
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- 插图：角色包 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# 助手ハルの3次元実験室・EP.07 — X1・X2・X3が開いてくれた3次元

> 新しい家族の名前がx1・x2・x3なので、軸が3本浮かびました。下宿400室をその空間に打ち、アバボットとショウジョウバエ研究員と一緒に**教師あり学習の5つの場面**を3D座標で見ます。

- ページ：`index.html`（GitHub Pages、1ファイル）
- 進行：助手ハル・ショウジョウバエ研究員（疑い役）・アバボット（確信役）。未公開の家族X1・X2・X3（シルエット）は3本の軸の持ち主として登場します。
- 問い：**正解の付いた点だけで、初めて見る家の値と「高い家」を当てられるだろうか？**

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方：画面最上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替：韓国語ページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版へ移動します。翻訳版のアドレスから入ればそのまま開きます。
- アドレスの末尾に `?lang=en` のように付ければ、その言語で直接開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 今すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 主要な数字（初めて見る100室基準）

| 主要な数字 | 画面の値 | 再現コードの元の値 |
|---|---|---|
| 最も近い平面（線形回帰）R² | **0.862** | 0.862（MSE 1374.097、平らな床 10032.292） |
| S字の丘（ロジスティック回帰、基準0.5）当たる割合 | **0.880** | 0.88 |
| 木1本（最後まで）→ 森（100本）当たる割合 | **0.850 → 0.910** | 0.85 → 0.91 |

その他の値：平面 ŷ = 2.268·x1 − 4.151·x3 + 109.385・3特徴の平面MSE 1360.107・例の家（120 m²、12年）z 1.099 → 0.750・基準0.3/0.5/0.7で高いと呼んだ家 40/32/25室（実際は30室）・質問2つの木 学習0.853・初めて見る家0.890・最後までの木 箱51個、深さ12、学習0.997・木の数1・3・10・30・100 → 0.850・0.870・0.890・0.900・0.910

## データ

**ラボタウン下宿・サンプルデータ** 400室（学習300・試験100）。実際の相場ではなく、`tools/experiment.py` がシード6で作った値です。

| 列 | 意味 | 範囲 |
|---|---|---|
| x1 | 面積 (m²) | 40 ~ 160 |
| x2 | 部屋数 | 1〜5（面積に沿って増える） |
| x3 | 築年数（建ててから何年か） | 0 ~ 40 |
| y | 価格（百万ウォン） | 24 ~ 512 |
| 高い家 | 価格300以上なら1 | 全体の0.318 |

価格 = 60 + 1.9·x1 + 12·x2 − 2.6·x3 +（築10年未満なら70）+ ノイズ（標準偏差30）。新築のプレミアムがあるので、境界が1本の直線ですべて当たるわけではありません。

## パート（0番の漫画 + 10個、せりふ40：ハル18・アバボット13・ショウジョウバエ9）

| # | パート | 場面 |
|---|---|---|
| 0 | 漫画で見る状況 | 漫画4枚 → 最後の1枚でx1・x2・x3の軸が伸びる |
| 1 | 導入：名札3つ、軸3本 | **3D** X1・X2・X3 → 軸3本 → 400室の点の雲、結果を先に |
| 2 | 1行は1点 | 帳簿の表 + **3D** (121, 4, 11) の点、価格は色 |
| 3 | 上の軸を正解へ | **3D** x2の位置に価格yが上がる、面積と部屋数の散布図 |
| 4 | 最も近い平面（線形回帰） | **3D** 平面 + 残差の棒、MSEの棒 |
| 5 | はい・いいえで（ロジスティック回帰） | **3D** S字の丘、基準の板 0.5 → 0.3 → 0.7 |
| 6 | 質問で分ける（決定木） | **3D** 壁2枚 → 箱4個 → 最後まで増やした判定 |
| 7 | 森の投票（ランダムフォレスト） | **3D** 木3本の層 → 100本の投票の高さ、木の数の曲線 |
| 8 | 年表（出典・歴史） | **3D** 棒の年表 |
| 9 | コードと結果 | 結果の表、コード行を強調 |
| 10 | まとめと代償 | **3D** 点の雲に戻る |

エンディング：ドット絵の紙吹雪、結果カード6枚、X1・X2・X3が順番に跳ねて挨拶。

## フォルダ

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

作り直し：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

漫画の絵を入れるには `images/comic/c1_lockers.webp`、`c2_ledger.webp`、`c3_idea.webp`、`c4_axes.webp`（16:9）を置いて `build_page.py` を再実行します。絵がない場合は表紙が代わりに出ます。

## 出典

- 原案：古典機械学習インフォグラフィックカード03〜07/60（教師ありデータセット・線形回帰・ロジスティック回帰・決定木・ランダムフォレスト、MindFrame Labs表記）。原図の絵・数字・ロゴは使っていません。
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805（最小二乗法）
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- 絵：キャラクターパック [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Yordamchi Haru 3D laboratoriyasi · EP.07 — X1 · X2 · X3 ochgan 3D

> Yangi oila aʼzolari nomi x1, x2, x3 boʻlgani uchun uchta oʻq tasavvur qilindi. 400 ta uyni shu fazoga joylab, Meva pashshasi va AbaBot bilan **nazoratli oʻrganishning besh sahnasini** 3D koordinatalarda koʻramiz.

- Sahifa: `index.html` (GitHub Pages, bitta fayl)
- Ishtirokchilar: yordamchi Haru · Meva pashshasi tadqiqotchisi (shubha boʻyicha) · AbaBot (ishonch boʻyicha), noma'lum oila aʼzolari X1·X2·X3 (silueti) uch oʻqning egasi sifatida chiqadi
- Savol: **javobi yozilgan nuqtalar bilan koʻrinmagan uyning narxini va «qimmat uy»ni topish mumkinmi?**

## Til

Bu seriya koreys asl nusxasi va 6 ta chet el tilidagi nashrda koʻrish mumkin.

- Tanlash: sahifa yuqoridagi menyudagi 🌐 til tanlovchi yoki pastki oʻng burchakdagi 🌐 bannerdan tanlanadi. Tanlangan til brauzerda saqlanadi.
- Avtomatik oʻtish: koreys sahifasiga birinchi marta kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa oʻsha tildagi nashrga oʻtiladi. Tarjima manzili bilan kirilsa, oʻsha joyda ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, oʻsha tilda darhol ochiladi.
- Tilli nashr fayllari `nom.tilkodi.html` koʻrinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy raqamlar (koʻrinmagan 100 uy boʻyicha)

| Asosiy raqamlar | Ekrandagi qiymat | Takrorlash kodidagi asl qiymat |
|---|---|---|
| Eng yaqin tekislik (chiziqli regressiya) R² | **0.862** | 0.862 (MSE 1374.097, tekis tag 10032.292) |
| S-tepalik (logistik regressiya, chegara 0.5) toʻgʻri ulushi | **0.880** | 0.88 |
| Bitta daraxt (oxirigacha) → oʻrmon (100 daraxt) toʻgʻri ulushi | **0.850 → 0.910** | 0.85 → 0.91 |

Boshqa qiymatlar: tekislik ŷ = 2.268·x1 − 4.151·x3 + 109.385 · uch xususiyatli tekislik MSE 1360.107 · namunaviy uy (120 m², 12 yil) z 1.099 → 0.750 · chegara 0.3/0.5/0.7 da qimmat deb atalgan uylar 40/32/25 (haqiqiy 30) · ikki savollik daraxt oʻquvda 0.853 · koʻrinmagan uyda 0.890 · oxirigacha daraxt 51 quti, chuqurlik 12, oʻquv 0.997 · daraxt soni 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## Maʼlumot

**Ranglar uyi qoʻnoqxonasi · namunaviy maʼlumot** 400 uy (oʻquv 300 · sinov 100). Haqiqiy narx emas, `tools/experiment.py` urugʻ 6 bilan yaratgan qiymatlar.

| Ustun | Maʼnosi | Qamrov |
|---|---|---|
| x1 | Maydon (m²) | 40 ~ 160 |
| x2 | Xonalar soni | 1 ~ 5 (maydonga ergashadi) |
| x3 | Yosh (necha yil boʻldi) | 0 ~ 40 |
| y | Narx (million won) | 24 ~ 512 |
| Qimmat uy | Narx 300 yoki undan yuqori boʻlsa 1 | Jami ulushi 0.318 |

Narx = 60 + 1.9·x1 + 12·x2 − 2.6·x3 + (10 yildan kam boʻlsa 70) + shovqin (ogʻish 30). Yangi uy ustamasi tufayli chegara bitta toʻgʻri chiziq bilan hammasini toʻgʻri ajratmaydi.

## Qismlar (0-komiks + 10 ta, 40 replika: Haru 18 · AbaBot 13 · Meva pashshasi 9)

| # | Qism | Sahna |
|---|---|---|
| 0 | Komikslarda vaziyat | 4 komiks → oxirgi kadrda x1·x2·x3 oʻqlari oʻsadi |
| 1 | Kirish: belgi uchta, oʻq uchta | **3D** X1·X2·X3 → oʻqlar uchta → 400 nuqta bulutı, avval natija |
| 2 | Bir qator — bir nuqta | Daftar jadvali + **3D** (121, 4, 11) nuqta, narx rangda |
| 3 | Yuqori oʻqni javobga bering | **3D** x2 oʻrniga narx y koʻtariladi, maydon–xonalar soni tarqalish grafigi |
| 4 | Eng yaqin tekislik (chiziqli regressiya) | **3D** tekislik + qoldiq chiziqlari, MSE ustunlari |
| 5 | Ha · yoʻq bilan (logistik regressiya) | **3D** S-tepalik, chegara taxtasi 0.5 → 0.3 → 0.7 |
| 6 | Savollar bilan ajratish (qaror daraxti) | **3D** ikki devor → 4 ta quti → oxirigacha choʻzilgan hukm |
| 7 | Oʻrmon ovozi (tasodifiy oʻrmon) | **3D** uchta daraxt qavati → 100 daraxt ovozi balandligi, daraxt soni egri chizigʻi |
| 8 | Tarix (manbalar · tarix) | **3D** ustunli tarix chizigʻi |
| 9 | Kod va natija | Natijalar jadvali, kod qatori ajratib koʻrsatiladi |
| 10 | Xulosa va narx | **3D** nuqtalar buluti qaytadi |

Yakuniy hodisa: piksel qogʻoz parchalari, 6 ta natija kartasi, X1·X2·X3 navbat bilan sakrab chiqib salom beradi.

## Papka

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

Qayta yaratish: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Komiks rasmlarini qoʻshish uchun `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9) ni joylang va `build_page.py` ni qayta ishga tushiring. Rasm boʻlmasa muqova koʻrinadi.

## Manba

- Asl gʻoya: klassik mashinaviy oʻrganish infografika kartalari 03~07/60 (nazoratli oʻrganish maʼlumotlari · chiziqli regressiya · logistik regressiya · qaror daraxti · tasodifiy oʻrmon, MindFrame Labs belgisi bilan). Asl rasm, raqam va logotiplar ishlatilmagan.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (eng kichik kvadratlar)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- Rasmlar: personaj toʻplami [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# Трёхмерная лаборатория ассистента Хару · Эп. 07 — Трёхмерный мир, который открыли X1 · X2 · X3

> Имена новых членов семьи — x1, x2, x3, поэтому появились три оси. Размещаем 400 квартир пансиона в этом пространстве и вместе с Дрозофилой и АбаБотом смотрим **пять сцен обучения с учителем** в 3D-координатах.

- Страница: `index.html` (GitHub Pages, один файл)
- Участники: ассистент Хару · Дрозофила-исследователь (отвечает за сомнения) · АбаБот (отвечает за уверенность); новые члены семьи X1·X2·X3 (силуэты) появляются как хозяева трёх осей.
- Вопрос: **можно ли по точкам с ответами угадать значение квартиры, которую видим впервые, и то, дорогая ли она?**

## Язык

Этот сериал доступен на корейском языке (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню — список 🌐 языка, или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом входе на корейскую страницу, если язык браузера поддерживается, открывается версия на нём. Если вы пришли по адресу перевода, он откроется сразу.
- Добавьте в конец адреса, например, `?lang=en`, и страница откроется сразу на этом языке.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Ключевые числа (на 100 квартирах, которые видим впервые)

| Ключевые числа | Значение на экране | Исходное значение из воспроизводимого кода |
|---|---|---|
| Ближайшая плоскость (линейная регрессия) R² | **0.862** | 0.862 (MSE 1374.097, плоский пол 10032.292) |
| S-образный холм (логистическая регрессия, порог 0,5) доля угаданных | **0.880** | 0.88 |
| Одно дерево (до конца) → лес (100 деревьев) доля угаданных | **0.850 → 0.910** | 0.85 → 0.91 |

Прочие значения: плоскость ŷ = 2.268·x1 − 4.151·x3 + 109.385 · MSE плоскости по трём признакам 1360.107 · пример дома (120 м², 12 лет) z 1.099 → 0.750 · при пороге 0.3/0.5/0.7 дорогими названы 40/32/25 домов (на самом деле 30) · дерево по двум вопросам: обучение 0.853 · незнакомые дома 0.890 · дерево до конца: 51 коробка, глубина 12, обучение 0.997 · число деревьев 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## данные

**Пример данных пансиона Лаптаун** — 400 квартир (обучение 300 · проверка 100). Это не реальные цены; значения созданы `tools/experiment.py` с seed 6.

| Столбец | Смысл | Объём |
|---|---|---|
| x1 | Площадь (м²) | 40 ~ 160 |
| x2 | Число комнат | 1 ~ 5 (растёт вместе с площадью) |
| x3 | Возраст (сколько лет зданию) | 0 ~ 40 |
| y | Цена (млн вон) | 24 ~ 512 |
| Дорогая квартира | Цена 300 и выше — 1 | 0.318 от целого |

Цена = 60 + 1,9·x1 + 12·x2 − 2,6·x3 + (если возраст меньше 10 лет, +70) + шум (стандартное отклонение 30). Из-за надбавки за новые дома граница не описывается одной прямой.

## Части (комикс 0 + 10 частей, 40 реплик: Хару 18 · АбаБот 13 · Дрозофила 9)

| # | Часть | Сцена |
|---|---|---|
| 0 | Ситуация в комиксе | Комикс из 4 кадров → в последнем кадре растут оси x1·x2·x3 |
| 1 | Вступление: три бирки, три оси | **3D** X1·X2·X3 → три оси → облако из 400 точек, сначала результат |
| 2 | Одна строка — одна точка | Таблица журнала + **3D** точка (121, 4, 11), цена — цветом |
| 3 | Верхнюю ось — ответу | **3D** на месте x2 поднимается ответ y, диаграмма площадь–число комнат |
| 4 | Ближайшая плоскость (линейная регрессия) | **3D** плоскость + палочки остатков, столбцы MSE |
| 5 | Да · нет (логистическая регрессия) | **3D** S-образный холм, пороговая плоскость 0,5 → 0,3 → 0,7 |
| 6 | Разделение вопросами (решающее дерево) | **3D** две стены → 4 коробки → при продолжении до конца |
| 7 | Голосование леса (случайный лес) | **3D** слои трёх деревьев → высота голосования 100 деревьев, кривая по числу деревьев |
| 8 | Хронология (источники · история) | **3D** столбцовая хронология |
| 9 | Код и результаты | Таблица результатов, подсветка строк кода |
| 10 | Итоги и цена | **3D** возврат к облаку точек |

Финальный эффект: пиксельное конфетти, 6 карточек результатов, X1·X2·X3 по очереди подпрыгивают и прощаются.

## Папка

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

Пересборка: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Чтобы добавить рисунки комикса, положите `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9) и запустите `build_page.py` снова. Если рисунков нет, вместо них показывается обложка.

## Источник

- Идея оригинала: карточка 03–07/60 инфографики по классическому машинному обучению (наборы данных для обучения с учителем · линейная регрессия · логистическая регрессия · решающее дерево · случайный лес, обозначение MindFrame Labs). Оригинальные рисунки и цифры не использованы.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (метод наименьших квадратов)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- Рисунки: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm 3 chiều của trợ lý Haru · EP.07 — Không gian 3 chiều do X1 · X2 · X3 mở ra

> Vì tên thành viên mới là x1, x2, x3 nên ba trục hiện ra. Rải 400 căn nhà trọ vào không gian đó, cùng Ruồi giấm và AbaBot xem **năm cảnh học có giám sát** dưới dạng tọa độ 3D.

- Trang: `index.html` (GitHub Pages, một tệp)
- Nhân vật: trợ lý Haru · Nhà nghiên cứu Ruồi giấm (phụ trách hoài nghi) · AbaBot (phụ trách tin chắc), thành viên bí mật X1·X2·X3 (bóng đen) xuất hiện làm chủ ba trục
- Câu hỏi: **Từ các điểm có đáp án, có thể đoán giá và 'nhà đắt' của căn chưa từng thấy không?**

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản dịch.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự chuyển: lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Con số chính (trên 100 căn chưa thấy)

| Con số chính | Giá trị trên màn hình | Giá trị gốc của mã tái hiện |
|---|---|---|
| Mặt phẳng gần nhất (hồi quy tuyến tính) R² | **0.862** | 0.862 (MSE 1374.097, nền phẳng 10032.292) |
| Đồi chữ S (hồi quy logistic, ngưỡng 0.5) tỷ lệ đúng | **0.880** | 0.88 |
| Một cây (đến cùng) → rừng (100 cây) tỷ lệ đúng | **0.850 → 0.910** | 0.85 → 0.91 |

Các giá trị khác: mặt phẳng ŷ = 2.268·x1 − 4.151·x3 + 109.385 · MSE mặt phẳng ba đặc trưng 1360.107 · căn ví dụ (120 m², 12 năm) z 1.099 → 0.750 · số nhà gọi là đắt ở ngưỡng 0.3/0.5/0.7 là 40/32/25 căn (thực tế 30) · cây hai câu hỏi học 0.853 · chưa thấy 0.890 · cây đến cùng 51 hộp, sâu 12, học 0.997 · số cây 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## Dữ liệu

**Dữ liệu ví dụ nhà trọ Lab Town** 400 căn (học 300 · thi 100). Không phải giá thị trường thật mà là giá trị do `tools/experiment.py` tạo với seed 6.

| Cột | Ý nghĩa | Phạm vi |
|---|---|---|
| x1 | Diện tích (m²) | 40 ~ 160 |
| x2 | Số phòng | 1 ~ 5 (đi theo diện tích) |
| x3 | Năm xây (đã xây bao nhiêu năm) | 0 ~ 40 |
| y | Giá (triệu won) | 24 ~ 512 |
| Nhà đắt | Giá từ 300 trở lên là 1 | 0.318 tổng số |

Giá = 60 + 1.9·x1 + 12·x2 − 2.6·x3 + (dưới 10 năm thì +70) + nhiễu (độ lệch chuẩn 30). Do phí cao cấp của nhà mới, ranh giới không khớp hết bằng một đường thẳng.

## Phần (truyện tranh 0 + 10 phần, 40 lời thoại: Haru 18 · AbaBot 13 · Ruồi giấm 9)

| # | Phần | Cảnh |
|---|---|---|
| 0 | Tình huống qua truyện tranh | Truyện tranh 4 tranh → tranh cuối trục x1·x2·x3 mọc ra |
| 1 | Mở đầu: ba thẻ tên, ba trục | **3D** X1·X2·X3 → ba trục → đám mây 400 căn, kết quả trước |
| 2 | Một hàng là một điểm | Bảng sổ + **3D** điểm (121, 4, 11), giá bằng màu |
| 3 | Trục trên dành cho đáp án | **3D** giá y nhảy lên vị trí x2, biểu đồ phân tán diện tích–số phòng |
| 4 | Mặt phẳng gần nhất (hồi quy tuyến tính) | **3D** mặt phẳng + thanh phần dư, cột MSE |
| 5 | Có hay không bằng (hồi quy logistic) | **3D** đồi chữ S, bảng ngưỡng 0.5 → 0.3 → 0.7 |
| 6 | Chia bằng câu hỏi (cây quyết định) | **3D** hai bức tường → 4 hộp → phán đoán khi kéo đến cùng |
| 7 | Bỏ phiếu của rừng (rừng ngẫu nhiên) | **3D** ba tầng cây → cột bỏ phiếu 100 cây, đường số cây |
| 8 | Dòng thời gian (nguồn · lịch sử) | **3D** dòng thời gian dạng cột |
| 9 | Mã và kết quả | Bảng kết quả, đánh dấu dòng mã |
| 10 | Tổng kết và cái giá | **3D** quay về đám mây điểm |

Sự kiện kết thúc: giấy màu pixel, 6 thẻ kết quả, X1·X2·X3 lần lượt nhảy lên chào.

## Thư mục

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

Tạo lại: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Để thêm tranh truyện, đặt `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9) rồi chạy lại `build_page.py`. Nếu thiếu tranh, ảnh bìa sẽ hiện thay.

## Nguồn

- Ý tưởng gốc: thẻ infographic học máy cổ điển 03~07/60 (tập dữ liệu học có giám sát · hồi quy tuyến tính · hồi quy logistic · cây quyết định · rừng ngẫu nhiên, ghi công MindFrame Labs). Không dùng hình, số hay logo gốc.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (bình phương tối thiểu)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- Hình: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 助手 Haru 的三维实验室 · EP.07 — X1 · X2 · X3 打开的三维世界

> 新成员的名字是 x1、x2、x3，所以浮现出了三条轴。把寄宿屋 400 间标在那个空间里，与果蝇、算盘宝一起，以 3D 坐标观看**监督学习的五个场景**。

- 页面：`index.html`（GitHub Pages，单文件）
- 出场：助手 Haru · 果蝇研究员（负责质疑）· 算盘宝（负责确信），未公开的成员 X1·X2·X3（剪影）作为三条轴的主人出场
- 问题：**用带答案的点，能猜中未见过房子的价格和“贵房”吗？**

## 语言

本系列可以用韩语原版和 6 种外语版阅读。

- 选择方法：可在页面最上方菜单的 🌐 语言选择框或右下角 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次访问韩语页面时，如果浏览器语言是受支持的语言，会自动切换到该语言版本。通过译文地址访问时则直接打开。
- 在地址末尾加上 `?lang=en` 之类即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 核心数字（未见过的 100 间为基准）

| 核心数字 | 画面值 | 复现代码原始值 |
|---|---|---|
| 最近的平面（线性回归）R² | **0.862** | 0.862（MSE 1374.097，平坦底面 10032.292） |
| S 形山丘（逻辑回归，阈值 0.5）猜中比例 | **0.880** | 0.88 |
| 一棵树（一直到底）→ 森林（100 棵）猜中比例 | **0.850 → 0.910** | 0.85 → 0.91 |

其他值：平面 ŷ = 2.268·x1 − 4.151·x3 + 109.385 · 三特征平面 MSE 1360.107 · 示例房 (120 m²，12 年) z 1.099 → 0.750 · 阈值 0.3/0.5/0.7 时判为贵房 40/32/25 间（实际 30 间） · 两个问题的树 学习 0.853 · 未见过的房子 0.890 · 一直到底的树 51 个方块，深度 12，学习 0.997 · 树的数量 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## 数据

**Labtown 寄宿屋 · 示例数据** 400 间（学习 300 · 测试 100）。并非实际行情，而是 `tools/experiment.py` 以种子 6 生成的值。

| 列 | 含义 | 范围 |
|---|---|---|
| x1 | 面积 (m²) | 40 ~ 160 |
| x2 | 房间数 | 1 ~ 5（跟随面积） |
| x3 | 房龄（建成多少年） | 0 ~ 40 |
| y | 价格（百万韩元） | 24 ~ 512 |
| 贵房 | 价格 300 以上记为 1 | 占全部的 0.318 |

价格 = 60 + 1.9·x1 + 12·x2 − 2.6·x3 +（10 年以内加 70）+ 噪声（标准差 30）。因为新房溢价，边界并不能用一条直线全部划分。

## 段落（第 0 号漫画 + 10 段，台词 40 句：Haru 18 · 算盘宝 13 · 果蝇 9）

| # | 段落 | 场景 |
|---|---|---|
| 0 | 漫画看情况 | 漫画 4 张 → 最后一张中 x1·x2·x3 轴生长 |
| 1 | 开场：三个名牌，三条轴 | **3D** X1·X2·X3 → 三条轴 → 400 间点云，先看结果 |
| 2 | 一行就是一个点 | 账本表 + **3D**（121, 4, 11）点，价格用颜色 |
| 3 | 把上方的轴交给答案 | **3D** x2 位置升起价格 y，面积–房间数散点图 |
| 4 | 最近的平面（线性回归） | **3D** 平面 + 残差竖线，MSE 柱状图 |
| 5 | 用是 / 否来判断（逻辑回归） | **3D** S 形山丘，阈值面 0.5 → 0.3 → 0.7 |
| 6 | 用提问来划分（决策树） | **3D** 两堵墙 → 4 个方块 → 一直延伸的判定 |
| 7 | 森林的投票（随机森林） | **3D** 三棵树的层 → 100 棵树投票高度，树数量曲线 |
| 8 | 年表（出处 · 历史） | **3D** 柱状年表 |
| 9 | 代码与结果 | 结果表，代码行高亮 |
| 10 | 总结与代价 | **3D** 回到点云 |

结尾彩蛋：像素彩纸，结果卡片 6 张，X1·X2·X3 依次跳起打招呼。

## 文件夹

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

重新生成：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

要放入漫画图片，请放置 `images/comic/c1_lockers.webp`、`c2_ledger.webp`、`c3_idea.webp`、`c4_axes.webp`（16:9）并重新运行 `build_page.py`。没有图片时会显示封面。

## 出处

- 原创构思：经典机器学习信息图卡片 03~07/60（监督学习数据集 · 线性回归 · 逻辑回归 · 决策树 · 随机森林，MindFrame Labs 标注）。未使用原图的图形、数字或标志。
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805（最小二乘）
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- 插图：角色包 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

# Assistant Haru's 3D Lab · EP.07 — The 3D World Opened by X1 · X2 · X3

> The new members' names are x1, x2, x3, so three axes came to mind. We plot 400 boarding houses in that space and, together with the Fruit Fly Researcher and AbaBot, look at **five scenes of supervised learning** as 3D coordinates.

- Page: `index.html` (GitHub Pages, one file)
- Cast: Assistant Haru · Fruit Fly Researcher (doubt) · AbaBot (certainty); the unrevealed members X1·X2·X3 (silhouettes) appear as owners of the three axes
- Question: **With points that have answers attached, can we predict the value of an unseen house and whether it is 'expensive'?**

## Language

This series is available in the Korean original and six foreign-language editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered by the browser.
- Auto-switch: when you first visit the Korean page, if your browser language is supported, it switches to that language edition. If you open a translated address, it opens as is.
- Add `?lang=en` to the end of the address to open directly in that language.
- Language edition files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Key numbers (based on the 100 unseen houses)

| Key numbers | On-screen value | Original value from the reproduction code |
|---|---|---|
| Closest plane (linear regression) R² | **0.862** | 0.862 (MSE 1374.097, flat floor 10032.292) |
| S-curve hill (logistic regression, threshold 0.5) hit rate | **0.880** | 0.88 |
| One tree (to the end) → forest (100 trees) hit rate | **0.850 → 0.910** | 0.85 → 0.91 |

Other values: plane ŷ = 2.268·x1 − 4.151·x3 + 109.385 · three-feature plane MSE 1360.107 · example house (120 m², 12 years) z 1.099 → 0.750 · houses called expensive at thresholds 0.3/0.5/0.7: 40/32/25 (actual 30) · two-question tree training 0.853 · unseen houses 0.890 · to-the-end tree 51 boxes, depth 12, training 0.997 · number of trees 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## Data

**Rap Town boarding houses · example data** 400 houses (300 training · 100 test). These are not actual market prices; they are values generated by `tools/experiment.py` with seed 6.

| Column | Meaning | Scope |
|---|---|---|
| x1 | Area (m²) | 40 ~ 160 |
| x2 | Number of rooms | 1 to 5 (follows the area) |
| x3 | Age (years since built) | 0 ~ 40 |
| y | Price (million won) | 24 ~ 512 |
| Expensive house | 1 if price is 300 or more | 0.318 of all houses |

Price = 60 + 1.9·x1 + 12·x2 − 2.6·x3 + (70 if under 10 years) + noise (standard deviation 30). Because of the new-home premium, a single straight boundary does not fit everything.

## Parts (comic 0 + 10 items, 40 lines: Haru 18 · AbaBot 13 · Fruit Fly 9)

| # | Part | Scene |
|---|---|---|
| 0 | The situation in comics | Four comic panels → in the last panel, the x1·x2·x3 axes grow |
| 1 | Intro: three name tags, three axes | **3D** X1·X2·X3 → three axes → 400-house point cloud, results first |
| 2 | One row is one point | Ledger table + **3D** (121, 4, 11) point, price as color |
| 3 | Give the vertical axis to the answer | **3D** price y rises onto the x2 position, area–rooms scatter plot |
| 4 | Closest plane (linear regression) | **3D** plane + residual bars, MSE bars |
| 5 | Yes or no (logistic regression) | **3D** S-curve hill, threshold panel 0.5 → 0.3 → 0.7 |
| 6 | Splitting with questions (decision tree) | **3D** two walls → 4 boxes → verdict from asking to the end |
| 7 | Forest vote (random forest) | **3D** layers of three trees → 100-tree vote height, number-of-trees curve |
| 8 | Timeline (sources · history) | **3D** bar timeline |
| 9 | Code and results | Results table, code line highlighted |
| 10 | Summary and trade-offs | **3D** back to the point cloud |

Ending event: pixel confetti, six result cards, and X1·X2·X3 jump up in turn to greet.

## Folder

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

To rebuild: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

To add comic art, place `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9) and rerun `build_page.py`. Without the images, the cover is shown instead.

## Sources

- Original idea: Classical machine learning infographic cards 03–07/60 (supervised learning dataset · linear regression · logistic regression · decision tree · random forest, credited to MindFrame Labs). The original drawings and numbers were not used.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (least squares)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- Art: character pack [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 助手 Haru 的三维实验室 · EP.07 — X1 · X2 · X3 打开的三维世界

> 新成员的名字是 x1、x2、x3，所以浮现出了三条轴。把寄宿屋 400 间标在那个空间里，与果蝇、算盘宝一起，以 3D 坐标观看**监督学习的五个场景**。

- 页面：`index.html`（GitHub Pages，单文件）
- 出场：助手 Haru · 果蝇研究员（负责质疑）· 算盘宝（负责确信），未公开的成员 X1·X2·X3（剪影）作为三条轴的主人出场
- 问题：**用带答案的点，能猜中未见过房子的价格和“贵房”吗？**

## 语言

本系列可以用韩语原版和 6 种外语版阅读。

- 选择方法：可在页面最上方菜单的 🌐 语言选择框或右下角 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次访问韩语页面时，如果浏览器语言是受支持的语言，会自动切换到该语言版本。通过译文地址访问时则直接打开。
- 在地址末尾加上 `?lang=en` 之类即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 核心数字（未见过的 100 间为基准）

| 核心数字 | 画面值 | 复现代码原始值 |
|---|---|---|
| 最近的平面（线性回归）R² | **0.862** | 0.862（MSE 1374.097，平坦底面 10032.292） |
| S 形山丘（逻辑回归，阈值 0.5）猜中比例 | **0.880** | 0.88 |
| 一棵树（一直到底）→ 森林（100 棵）猜中比例 | **0.850 → 0.910** | 0.85 → 0.91 |

其他值：平面 ŷ = 2.268·x1 − 4.151·x3 + 109.385 · 三特征平面 MSE 1360.107 · 示例房 (120 m²，12 年) z 1.099 → 0.750 · 阈值 0.3/0.5/0.7 时判为贵房 40/32/25 间（实际 30 间） · 两个问题的树 学习 0.853 · 未见过的房子 0.890 · 一直到底的树 51 个方块，深度 12，学习 0.997 · 树的数量 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## 数据

**Labtown 寄宿屋 · 示例数据** 400 间（学习 300 · 测试 100）。并非实际行情，而是 `tools/experiment.py` 以种子 6 生成的值。

| 列 | 含义 | 范围 |
|---|---|---|
| x1 | 面积 (m²) | 40 ~ 160 |
| x2 | 房间数 | 1 ~ 5（跟随面积） |
| x3 | 房龄（建成多少年） | 0 ~ 40 |
| y | 价格（百万韩元） | 24 ~ 512 |
| 贵房 | 价格 300 以上记为 1 | 占全部的 0.318 |

价格 = 60 + 1.9·x1 + 12·x2 − 2.6·x3 +（10 年以内加 70）+ 噪声（标准差 30）。因为新房溢价，边界并不能用一条直线全部划分。

## 段落（第 0 号漫画 + 10 段，台词 40 句：Haru 18 · 算盘宝 13 · 果蝇 9）

| # | 段落 | 场景 |
|---|---|---|
| 0 | 漫画看情况 | 漫画 4 张 → 最后一张中 x1·x2·x3 轴生长 |
| 1 | 开场：三个名牌，三条轴 | **3D** X1·X2·X3 → 三条轴 → 400 间点云，先看结果 |
| 2 | 一行就是一个点 | 账本表 + **3D**（121, 4, 11）点，价格用颜色 |
| 3 | 把上方的轴交给答案 | **3D** x2 位置升起价格 y，面积–房间数散点图 |
| 4 | 最近的平面（线性回归） | **3D** 平面 + 残差竖线，MSE 柱状图 |
| 5 | 用是 / 否来判断（逻辑回归） | **3D** S 形山丘，阈值面 0.5 → 0.3 → 0.7 |
| 6 | 用提问来划分（决策树） | **3D** 两堵墙 → 4 个方块 → 一直延伸的判定 |
| 7 | 森林的投票（随机森林） | **3D** 三棵树的层 → 100 棵树投票高度，树数量曲线 |
| 8 | 年表（出处 · 历史） | **3D** 柱状年表 |
| 9 | 代码与结果 | 结果表，代码行高亮 |
| 10 | 总结与代价 | **3D** 回到点云 |

结尾彩蛋：像素彩纸，结果卡片 6 张，X1·X2·X3 依次跳起打招呼。

## 文件夹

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

重新生成：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

要放入漫画图片，请放置 `images/comic/c1_lockers.webp`、`c2_ledger.webp`、`c3_idea.webp`、`c4_axes.webp`（16:9）并重新运行 `build_page.py`。没有图片时会显示封面。

## 出处

- 原创构思：经典机器学习信息图卡片 03~07/60（监督学习数据集 · 线性回归 · 逻辑回归 · 决策树 · 随机森林，MindFrame Labs 标注）。未使用原图的图形、数字或标志。
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805（最小二乘）
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- 插图：角色包 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# 助手ハルの3次元実験室・EP.07 — X1・X2・X3が開いてくれた3次元

> 新しい家族の名前がx1・x2・x3なので、軸が3本浮かびました。下宿400室をその空間に打ち、アバボットとショウジョウバエ研究員と一緒に**教師あり学習の5つの場面**を3D座標で見ます。

- ページ：`index.html`（GitHub Pages、1ファイル）
- 進行：助手ハル・ショウジョウバエ研究員（疑い役）・アバボット（確信役）。未公開の家族X1・X2・X3（シルエット）は3本の軸の持ち主として登場します。
- 問い：**正解の付いた点だけで、初めて見る家の値と「高い家」を当てられるだろうか？**

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方：画面最上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替：韓国語ページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版へ移動します。翻訳版のアドレスから入ればそのまま開きます。
- アドレスの末尾に `?lang=en` のように付ければ、その言語で直接開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 今すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 主要な数字（初めて見る100室基準）

| 主要な数字 | 画面の値 | 再現コードの元の値 |
|---|---|---|
| 最も近い平面（線形回帰）R² | **0.862** | 0.862（MSE 1374.097、平らな床 10032.292） |
| S字の丘（ロジスティック回帰、基準0.5）当たる割合 | **0.880** | 0.88 |
| 木1本（最後まで）→ 森（100本）当たる割合 | **0.850 → 0.910** | 0.85 → 0.91 |

その他の値：平面 ŷ = 2.268·x1 − 4.151·x3 + 109.385・3特徴の平面MSE 1360.107・例の家（120 m²、12年）z 1.099 → 0.750・基準0.3/0.5/0.7で高いと呼んだ家 40/32/25室（実際は30室）・質問2つの木 学習0.853・初めて見る家0.890・最後までの木 箱51個、深さ12、学習0.997・木の数1・3・10・30・100 → 0.850・0.870・0.890・0.900・0.910

## データ

**ラボタウン下宿・サンプルデータ** 400室（学習300・試験100）。実際の相場ではなく、`tools/experiment.py` がシード6で作った値です。

| 列 | 意味 | 範囲 |
|---|---|---|
| x1 | 面積 (m²) | 40 ~ 160 |
| x2 | 部屋数 | 1〜5（面積に沿って増える） |
| x3 | 築年数（建ててから何年か） | 0 ~ 40 |
| y | 価格（百万ウォン） | 24 ~ 512 |
| 高い家 | 価格300以上なら1 | 全体の0.318 |

価格 = 60 + 1.9·x1 + 12·x2 − 2.6·x3 +（築10年未満なら70）+ ノイズ（標準偏差30）。新築のプレミアムがあるので、境界が1本の直線ですべて当たるわけではありません。

## パート（0番の漫画 + 10個、せりふ40：ハル18・アバボット13・ショウジョウバエ9）

| # | パート | 場面 |
|---|---|---|
| 0 | 漫画で見る状況 | 漫画4枚 → 最後の1枚でx1・x2・x3の軸が伸びる |
| 1 | 導入：名札3つ、軸3本 | **3D** X1・X2・X3 → 軸3本 → 400室の点の雲、結果を先に |
| 2 | 1行は1点 | 帳簿の表 + **3D** (121, 4, 11) の点、価格は色 |
| 3 | 上の軸を正解へ | **3D** x2の位置に価格yが上がる、面積と部屋数の散布図 |
| 4 | 最も近い平面（線形回帰） | **3D** 平面 + 残差の棒、MSEの棒 |
| 5 | はい・いいえで（ロジスティック回帰） | **3D** S字の丘、基準の板 0.5 → 0.3 → 0.7 |
| 6 | 質問で分ける（決定木） | **3D** 壁2枚 → 箱4個 → 最後まで増やした判定 |
| 7 | 森の投票（ランダムフォレスト） | **3D** 木3本の層 → 100本の投票の高さ、木の数の曲線 |
| 8 | 年表（出典・歴史） | **3D** 棒の年表 |
| 9 | コードと結果 | 結果の表、コード行を強調 |
| 10 | まとめと代償 | **3D** 点の雲に戻る |

エンディング：ドット絵の紙吹雪、結果カード6枚、X1・X2・X3が順番に跳ねて挨拶。

## フォルダ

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

作り直し：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

漫画の絵を入れるには `images/comic/c1_lockers.webp`、`c2_ledger.webp`、`c3_idea.webp`、`c4_axes.webp`（16:9）を置いて `build_page.py` を再実行します。絵がない場合は表紙が代わりに出ます。

## 出典

- 原案：古典機械学習インフォグラフィックカード03〜07/60（教師ありデータセット・線形回帰・ロジスティック回帰・決定木・ランダムフォレスト、MindFrame Labs表記）。原図の絵・数字・ロゴは使っていません。
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805（最小二乗法）
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- 絵：キャラクターパック [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Yordamchi Haru 3D laboratoriyasi · EP.07 — X1 · X2 · X3 ochgan 3D

> Yangi oila aʼzolari nomi x1, x2, x3 boʻlgani uchun uchta oʻq tasavvur qilindi. 400 ta uyni shu fazoga joylab, Meva pashshasi va AbaBot bilan **nazoratli oʻrganishning besh sahnasini** 3D koordinatalarda koʻramiz.

- Sahifa: `index.html` (GitHub Pages, bitta fayl)
- Ishtirokchilar: yordamchi Haru · Meva pashshasi tadqiqotchisi (shubha boʻyicha) · AbaBot (ishonch boʻyicha), noma'lum oila aʼzolari X1·X2·X3 (silueti) uch oʻqning egasi sifatida chiqadi
- Savol: **javobi yozilgan nuqtalar bilan koʻrinmagan uyning narxini va «qimmat uy»ni topish mumkinmi?**

## Til

Bu seriya koreys asl nusxasi va 6 ta chet el tilidagi nashrda koʻrish mumkin.

- Tanlash: sahifa yuqoridagi menyudagi 🌐 til tanlovchi yoki pastki oʻng burchakdagi 🌐 bannerdan tanlanadi. Tanlangan til brauzerda saqlanadi.
- Avtomatik oʻtish: koreys sahifasiga birinchi marta kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa oʻsha tildagi nashrga oʻtiladi. Tarjima manzili bilan kirilsa, oʻsha joyda ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, oʻsha tilda darhol ochiladi.
- Tilli nashr fayllari `nom.tilkodi.html` koʻrinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy raqamlar (koʻrinmagan 100 uy boʻyicha)

| Asosiy raqamlar | Ekrandagi qiymat | Takrorlash kodidagi asl qiymat |
|---|---|---|
| Eng yaqin tekislik (chiziqli regressiya) R² | **0.862** | 0.862 (MSE 1374.097, tekis tag 10032.292) |
| S-tepalik (logistik regressiya, chegara 0.5) toʻgʻri ulushi | **0.880** | 0.88 |
| Bitta daraxt (oxirigacha) → oʻrmon (100 daraxt) toʻgʻri ulushi | **0.850 → 0.910** | 0.85 → 0.91 |

Boshqa qiymatlar: tekislik ŷ = 2.268·x1 − 4.151·x3 + 109.385 · uch xususiyatli tekislik MSE 1360.107 · namunaviy uy (120 m², 12 yil) z 1.099 → 0.750 · chegara 0.3/0.5/0.7 da qimmat deb atalgan uylar 40/32/25 (haqiqiy 30) · ikki savollik daraxt oʻquvda 0.853 · koʻrinmagan uyda 0.890 · oxirigacha daraxt 51 quti, chuqurlik 12, oʻquv 0.997 · daraxt soni 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## Maʼlumot

**Ranglar uyi qoʻnoqxonasi · namunaviy maʼlumot** 400 uy (oʻquv 300 · sinov 100). Haqiqiy narx emas, `tools/experiment.py` urugʻ 6 bilan yaratgan qiymatlar.

| Ustun | Maʼnosi | Qamrov |
|---|---|---|
| x1 | Maydon (m²) | 40 ~ 160 |
| x2 | Xonalar soni | 1 ~ 5 (maydonga ergashadi) |
| x3 | Yosh (necha yil boʻldi) | 0 ~ 40 |
| y | Narx (million won) | 24 ~ 512 |
| Qimmat uy | Narx 300 yoki undan yuqori boʻlsa 1 | Jami ulushi 0.318 |

Narx = 60 + 1.9·x1 + 12·x2 − 2.6·x3 + (10 yildan kam boʻlsa 70) + shovqin (ogʻish 30). Yangi uy ustamasi tufayli chegara bitta toʻgʻri chiziq bilan hammasini toʻgʻri ajratmaydi.

## Qismlar (0-komiks + 10 ta, 40 replika: Haru 18 · AbaBot 13 · Meva pashshasi 9)

| # | Qism | Sahna |
|---|---|---|
| 0 | Komikslarda vaziyat | 4 komiks → oxirgi kadrda x1·x2·x3 oʻqlari oʻsadi |
| 1 | Kirish: belgi uchta, oʻq uchta | **3D** X1·X2·X3 → oʻqlar uchta → 400 nuqta bulutı, avval natija |
| 2 | Bir qator — bir nuqta | Daftar jadvali + **3D** (121, 4, 11) nuqta, narx rangda |
| 3 | Yuqori oʻqni javobga bering | **3D** x2 oʻrniga narx y koʻtariladi, maydon–xonalar soni tarqalish grafigi |
| 4 | Eng yaqin tekislik (chiziqli regressiya) | **3D** tekislik + qoldiq chiziqlari, MSE ustunlari |
| 5 | Ha · yoʻq bilan (logistik regressiya) | **3D** S-tepalik, chegara taxtasi 0.5 → 0.3 → 0.7 |
| 6 | Savollar bilan ajratish (qaror daraxti) | **3D** ikki devor → 4 ta quti → oxirigacha choʻzilgan hukm |
| 7 | Oʻrmon ovozi (tasodifiy oʻrmon) | **3D** uchta daraxt qavati → 100 daraxt ovozi balandligi, daraxt soni egri chizigʻi |
| 8 | Tarix (manbalar · tarix) | **3D** ustunli tarix chizigʻi |
| 9 | Kod va natija | Natijalar jadvali, kod qatori ajratib koʻrsatiladi |
| 10 | Xulosa va narx | **3D** nuqtalar buluti qaytadi |

Yakuniy hodisa: piksel qogʻoz parchalari, 6 ta natija kartasi, X1·X2·X3 navbat bilan sakrab chiqib salom beradi.

## Papka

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

Qayta yaratish: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Komiks rasmlarini qoʻshish uchun `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9) ni joylang va `build_page.py` ni qayta ishga tushiring. Rasm boʻlmasa muqova koʻrinadi.

## Manba

- Asl gʻoya: klassik mashinaviy oʻrganish infografika kartalari 03~07/60 (nazoratli oʻrganish maʼlumotlari · chiziqli regressiya · logistik regressiya · qaror daraxti · tasodifiy oʻrmon, MindFrame Labs belgisi bilan). Asl rasm, raqam va logotiplar ishlatilmagan.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (eng kichik kvadratlar)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- Rasmlar: personaj toʻplami [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# Трёхмерная лаборатория ассистента Хару · Эп. 07 — Трёхмерный мир, который открыли X1 · X2 · X3

> Имена новых членов семьи — x1, x2, x3, поэтому появились три оси. Размещаем 400 квартир пансиона в этом пространстве и вместе с Дрозофилой и АбаБотом смотрим **пять сцен обучения с учителем** в 3D-координатах.

- Страница: `index.html` (GitHub Pages, один файл)
- Участники: ассистент Хару · Дрозофила-исследователь (отвечает за сомнения) · АбаБот (отвечает за уверенность); новые члены семьи X1·X2·X3 (силуэты) появляются как хозяева трёх осей.
- Вопрос: **можно ли по точкам с ответами угадать значение квартиры, которую видим впервые, и то, дорогая ли она?**

## Язык

Этот сериал доступен на корейском языке (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню — список 🌐 языка, или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом входе на корейскую страницу, если язык браузера поддерживается, открывается версия на нём. Если вы пришли по адресу перевода, он откроется сразу.
- Добавьте в конец адреса, например, `?lang=en`, и страница откроется сразу на этом языке.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Ключевые числа (на 100 квартирах, которые видим впервые)

| Ключевые числа | Значение на экране | Исходное значение из воспроизводимого кода |
|---|---|---|
| Ближайшая плоскость (линейная регрессия) R² | **0.862** | 0.862 (MSE 1374.097, плоский пол 10032.292) |
| S-образный холм (логистическая регрессия, порог 0,5) доля угаданных | **0.880** | 0.88 |
| Одно дерево (до конца) → лес (100 деревьев) доля угаданных | **0.850 → 0.910** | 0.85 → 0.91 |

Прочие значения: плоскость ŷ = 2.268·x1 − 4.151·x3 + 109.385 · MSE плоскости по трём признакам 1360.107 · пример дома (120 м², 12 лет) z 1.099 → 0.750 · при пороге 0.3/0.5/0.7 дорогими названы 40/32/25 домов (на самом деле 30) · дерево по двум вопросам: обучение 0.853 · незнакомые дома 0.890 · дерево до конца: 51 коробка, глубина 12, обучение 0.997 · число деревьев 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## данные

**Пример данных пансиона Лаптаун** — 400 квартир (обучение 300 · проверка 100). Это не реальные цены; значения созданы `tools/experiment.py` с seed 6.

| Столбец | Смысл | Объём |
|---|---|---|
| x1 | Площадь (м²) | 40 ~ 160 |
| x2 | Число комнат | 1 ~ 5 (растёт вместе с площадью) |
| x3 | Возраст (сколько лет зданию) | 0 ~ 40 |
| y | Цена (млн вон) | 24 ~ 512 |
| Дорогая квартира | Цена 300 и выше — 1 | 0.318 от целого |

Цена = 60 + 1,9·x1 + 12·x2 − 2,6·x3 + (если возраст меньше 10 лет, +70) + шум (стандартное отклонение 30). Из-за надбавки за новые дома граница не описывается одной прямой.

## Части (комикс 0 + 10 частей, 40 реплик: Хару 18 · АбаБот 13 · Дрозофила 9)

| # | Часть | Сцена |
|---|---|---|
| 0 | Ситуация в комиксе | Комикс из 4 кадров → в последнем кадре растут оси x1·x2·x3 |
| 1 | Вступление: три бирки, три оси | **3D** X1·X2·X3 → три оси → облако из 400 точек, сначала результат |
| 2 | Одна строка — одна точка | Таблица журнала + **3D** точка (121, 4, 11), цена — цветом |
| 3 | Верхнюю ось — ответу | **3D** на месте x2 поднимается ответ y, диаграмма площадь–число комнат |
| 4 | Ближайшая плоскость (линейная регрессия) | **3D** плоскость + палочки остатков, столбцы MSE |
| 5 | Да · нет (логистическая регрессия) | **3D** S-образный холм, пороговая плоскость 0,5 → 0,3 → 0,7 |
| 6 | Разделение вопросами (решающее дерево) | **3D** две стены → 4 коробки → при продолжении до конца |
| 7 | Голосование леса (случайный лес) | **3D** слои трёх деревьев → высота голосования 100 деревьев, кривая по числу деревьев |
| 8 | Хронология (источники · история) | **3D** столбцовая хронология |
| 9 | Код и результаты | Таблица результатов, подсветка строк кода |
| 10 | Итоги и цена | **3D** возврат к облаку точек |

Финальный эффект: пиксельное конфетти, 6 карточек результатов, X1·X2·X3 по очереди подпрыгивают и прощаются.

## Папка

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

Пересборка: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Чтобы добавить рисунки комикса, положите `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9) и запустите `build_page.py` снова. Если рисунков нет, вместо них показывается обложка.

## Источник

- Идея оригинала: карточка 03–07/60 инфографики по классическому машинному обучению (наборы данных для обучения с учителем · линейная регрессия · логистическая регрессия · решающее дерево · случайный лес, обозначение MindFrame Labs). Оригинальные рисунки и цифры не использованы.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (метод наименьших квадратов)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- Рисунки: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm 3 chiều của trợ lý Haru · EP.07 — Không gian 3 chiều do X1 · X2 · X3 mở ra

> Vì tên thành viên mới là x1, x2, x3 nên ba trục hiện ra. Rải 400 căn nhà trọ vào không gian đó, cùng Ruồi giấm và AbaBot xem **năm cảnh học có giám sát** dưới dạng tọa độ 3D.

- Trang: `index.html` (GitHub Pages, một tệp)
- Nhân vật: trợ lý Haru · Nhà nghiên cứu Ruồi giấm (phụ trách hoài nghi) · AbaBot (phụ trách tin chắc), thành viên bí mật X1·X2·X3 (bóng đen) xuất hiện làm chủ ba trục
- Câu hỏi: **Từ các điểm có đáp án, có thể đoán giá và 'nhà đắt' của căn chưa từng thấy không?**

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản dịch.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự chuyển: lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Con số chính (trên 100 căn chưa thấy)

| Con số chính | Giá trị trên màn hình | Giá trị gốc của mã tái hiện |
|---|---|---|
| Mặt phẳng gần nhất (hồi quy tuyến tính) R² | **0.862** | 0.862 (MSE 1374.097, nền phẳng 10032.292) |
| Đồi chữ S (hồi quy logistic, ngưỡng 0.5) tỷ lệ đúng | **0.880** | 0.88 |
| Một cây (đến cùng) → rừng (100 cây) tỷ lệ đúng | **0.850 → 0.910** | 0.85 → 0.91 |

Các giá trị khác: mặt phẳng ŷ = 2.268·x1 − 4.151·x3 + 109.385 · MSE mặt phẳng ba đặc trưng 1360.107 · căn ví dụ (120 m², 12 năm) z 1.099 → 0.750 · số nhà gọi là đắt ở ngưỡng 0.3/0.5/0.7 là 40/32/25 căn (thực tế 30) · cây hai câu hỏi học 0.853 · chưa thấy 0.890 · cây đến cùng 51 hộp, sâu 12, học 0.997 · số cây 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## Dữ liệu

**Dữ liệu ví dụ nhà trọ Lab Town** 400 căn (học 300 · thi 100). Không phải giá thị trường thật mà là giá trị do `tools/experiment.py` tạo với seed 6.

| Cột | Ý nghĩa | Phạm vi |
|---|---|---|
| x1 | Diện tích (m²) | 40 ~ 160 |
| x2 | Số phòng | 1 ~ 5 (đi theo diện tích) |
| x3 | Năm xây (đã xây bao nhiêu năm) | 0 ~ 40 |
| y | Giá (triệu won) | 24 ~ 512 |
| Nhà đắt | Giá từ 300 trở lên là 1 | 0.318 tổng số |

Giá = 60 + 1.9·x1 + 12·x2 − 2.6·x3 + (dưới 10 năm thì +70) + nhiễu (độ lệch chuẩn 30). Do phí cao cấp của nhà mới, ranh giới không khớp hết bằng một đường thẳng.

## Phần (truyện tranh 0 + 10 phần, 40 lời thoại: Haru 18 · AbaBot 13 · Ruồi giấm 9)

| # | Phần | Cảnh |
|---|---|---|
| 0 | Tình huống qua truyện tranh | Truyện tranh 4 tranh → tranh cuối trục x1·x2·x3 mọc ra |
| 1 | Mở đầu: ba thẻ tên, ba trục | **3D** X1·X2·X3 → ba trục → đám mây 400 căn, kết quả trước |
| 2 | Một hàng là một điểm | Bảng sổ + **3D** điểm (121, 4, 11), giá bằng màu |
| 3 | Trục trên dành cho đáp án | **3D** giá y nhảy lên vị trí x2, biểu đồ phân tán diện tích–số phòng |
| 4 | Mặt phẳng gần nhất (hồi quy tuyến tính) | **3D** mặt phẳng + thanh phần dư, cột MSE |
| 5 | Có hay không bằng (hồi quy logistic) | **3D** đồi chữ S, bảng ngưỡng 0.5 → 0.3 → 0.7 |
| 6 | Chia bằng câu hỏi (cây quyết định) | **3D** hai bức tường → 4 hộp → phán đoán khi kéo đến cùng |
| 7 | Bỏ phiếu của rừng (rừng ngẫu nhiên) | **3D** ba tầng cây → cột bỏ phiếu 100 cây, đường số cây |
| 8 | Dòng thời gian (nguồn · lịch sử) | **3D** dòng thời gian dạng cột |
| 9 | Mã và kết quả | Bảng kết quả, đánh dấu dòng mã |
| 10 | Tổng kết và cái giá | **3D** quay về đám mây điểm |

Sự kiện kết thúc: giấy màu pixel, 6 thẻ kết quả, X1·X2·X3 lần lượt nhảy lên chào.

## Thư mục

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

Tạo lại: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Để thêm tranh truyện, đặt `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9) rồi chạy lại `build_page.py`. Nếu thiếu tranh, ảnh bìa sẽ hiện thay.

## Nguồn

- Ý tưởng gốc: thẻ infographic học máy cổ điển 03~07/60 (tập dữ liệu học có giám sát · hồi quy tuyến tính · hồi quy logistic · cây quyết định · rừng ngẫu nhiên, ghi công MindFrame Labs). Không dùng hình, số hay logo gốc.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (bình phương tối thiểu)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- Hình: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 助手ハルの3次元実験室・EP.07 — X1・X2・X3が開いてくれた3次元

> 新しい家族の名前がx1・x2・x3なので、軸が3本浮かびました。下宿400室をその空間に打ち、アバボットとショウジョウバエ研究員と一緒に**教師あり学習の5つの場面**を3D座標で見ます。

- ページ：`index.html`（GitHub Pages、1ファイル）
- 進行：助手ハル・ショウジョウバエ研究員（疑い役）・アバボット（確信役）。未公開の家族X1・X2・X3（シルエット）は3本の軸の持ち主として登場します。
- 問い：**正解の付いた点だけで、初めて見る家の値と「高い家」を当てられるだろうか？**

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方：画面最上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替：韓国語ページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版へ移動します。翻訳版のアドレスから入ればそのまま開きます。
- アドレスの末尾に `?lang=en` のように付ければ、その言語で直接開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 今すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 主要な数字（初めて見る100室基準）

| 主要な数字 | 画面の値 | 再現コードの元の値 |
|---|---|---|
| 最も近い平面（線形回帰）R² | **0.862** | 0.862（MSE 1374.097、平らな床 10032.292） |
| S字の丘（ロジスティック回帰、基準0.5）当たる割合 | **0.880** | 0.88 |
| 木1本（最後まで）→ 森（100本）当たる割合 | **0.850 → 0.910** | 0.85 → 0.91 |

その他の値：平面 ŷ = 2.268·x1 − 4.151·x3 + 109.385・3特徴の平面MSE 1360.107・例の家（120 m²、12年）z 1.099 → 0.750・基準0.3/0.5/0.7で高いと呼んだ家 40/32/25室（実際は30室）・質問2つの木 学習0.853・初めて見る家0.890・最後までの木 箱51個、深さ12、学習0.997・木の数1・3・10・30・100 → 0.850・0.870・0.890・0.900・0.910

## データ

**ラボタウン下宿・サンプルデータ** 400室（学習300・試験100）。実際の相場ではなく、`tools/experiment.py` がシード6で作った値です。

| 列 | 意味 | 範囲 |
|---|---|---|
| x1 | 面積 (m²) | 40 ~ 160 |
| x2 | 部屋数 | 1〜5（面積に沿って増える） |
| x3 | 築年数（建ててから何年か） | 0 ~ 40 |
| y | 価格（百万ウォン） | 24 ~ 512 |
| 高い家 | 価格300以上なら1 | 全体の0.318 |

価格 = 60 + 1.9·x1 + 12·x2 − 2.6·x3 +（築10年未満なら70）+ ノイズ（標準偏差30）。新築のプレミアムがあるので、境界が1本の直線ですべて当たるわけではありません。

## パート（0番の漫画 + 10個、せりふ40：ハル18・アバボット13・ショウジョウバエ9）

| # | パート | 場面 |
|---|---|---|
| 0 | 漫画で見る状況 | 漫画4枚 → 最後の1枚でx1・x2・x3の軸が伸びる |
| 1 | 導入：名札3つ、軸3本 | **3D** X1・X2・X3 → 軸3本 → 400室の点の雲、結果を先に |
| 2 | 1行は1点 | 帳簿の表 + **3D** (121, 4, 11) の点、価格は色 |
| 3 | 上の軸を正解へ | **3D** x2の位置に価格yが上がる、面積と部屋数の散布図 |
| 4 | 最も近い平面（線形回帰） | **3D** 平面 + 残差の棒、MSEの棒 |
| 5 | はい・いいえで（ロジスティック回帰） | **3D** S字の丘、基準の板 0.5 → 0.3 → 0.7 |
| 6 | 質問で分ける（決定木） | **3D** 壁2枚 → 箱4個 → 最後まで増やした判定 |
| 7 | 森の投票（ランダムフォレスト） | **3D** 木3本の層 → 100本の投票の高さ、木の数の曲線 |
| 8 | 年表（出典・歴史） | **3D** 棒の年表 |
| 9 | コードと結果 | 結果の表、コード行を強調 |
| 10 | まとめと代償 | **3D** 点の雲に戻る |

エンディング：ドット絵の紙吹雪、結果カード6枚、X1・X2・X3が順番に跳ねて挨拶。

## フォルダ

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

作り直し：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

漫画の絵を入れるには `images/comic/c1_lockers.webp`、`c2_ledger.webp`、`c3_idea.webp`、`c4_axes.webp`（16:9）を置いて `build_page.py` を再実行します。絵がない場合は表紙が代わりに出ます。

## 出典

- 原案：古典機械学習インフォグラフィックカード03〜07/60（教師ありデータセット・線形回帰・ロジスティック回帰・決定木・ランダムフォレスト、MindFrame Labs表記）。原図の絵・数字・ロゴは使っていません。
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805（最小二乗法）
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- 絵：キャラクターパック [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

# Assistant Haru's 3D Lab · EP.07 — The 3D World Opened by X1 · X2 · X3

> The new members' names are x1, x2, x3, so three axes came to mind. We plot 400 boarding houses in that space and, together with the Fruit Fly Researcher and AbaBot, look at **five scenes of supervised learning** as 3D coordinates.

- Page: `index.html` (GitHub Pages, one file)
- Cast: Assistant Haru · Fruit Fly Researcher (doubt) · AbaBot (certainty); the unrevealed members X1·X2·X3 (silhouettes) appear as owners of the three axes
- Question: **With points that have answers attached, can we predict the value of an unseen house and whether it is 'expensive'?**

## Language

This series is available in the Korean original and six foreign-language editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered by the browser.
- Auto-switch: when you first visit the Korean page, if your browser language is supported, it switches to that language edition. If you open a translated address, it opens as is.
- Add `?lang=en` to the end of the address to open directly in that language.
- Language edition files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Key numbers (based on the 100 unseen houses)

| Key numbers | On-screen value | Original value from the reproduction code |
|---|---|---|
| Closest plane (linear regression) R² | **0.862** | 0.862 (MSE 1374.097, flat floor 10032.292) |
| S-curve hill (logistic regression, threshold 0.5) hit rate | **0.880** | 0.88 |
| One tree (to the end) → forest (100 trees) hit rate | **0.850 → 0.910** | 0.85 → 0.91 |

Other values: plane ŷ = 2.268·x1 − 4.151·x3 + 109.385 · three-feature plane MSE 1360.107 · example house (120 m², 12 years) z 1.099 → 0.750 · houses called expensive at thresholds 0.3/0.5/0.7: 40/32/25 (actual 30) · two-question tree training 0.853 · unseen houses 0.890 · to-the-end tree 51 boxes, depth 12, training 0.997 · number of trees 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## Data

**Rap Town boarding houses · example data** 400 houses (300 training · 100 test). These are not actual market prices; they are values generated by `tools/experiment.py` with seed 6.

| Column | Meaning | Scope |
|---|---|---|
| x1 | Area (m²) | 40 ~ 160 |
| x2 | Number of rooms | 1 to 5 (follows the area) |
| x3 | Age (years since built) | 0 ~ 40 |
| y | Price (million won) | 24 ~ 512 |
| Expensive house | 1 if price is 300 or more | 0.318 of all houses |

Price = 60 + 1.9·x1 + 12·x2 − 2.6·x3 + (70 if under 10 years) + noise (standard deviation 30). Because of the new-home premium, a single straight boundary does not fit everything.

## Parts (comic 0 + 10 items, 40 lines: Haru 18 · AbaBot 13 · Fruit Fly 9)

| # | Part | Scene |
|---|---|---|
| 0 | The situation in comics | Four comic panels → in the last panel, the x1·x2·x3 axes grow |
| 1 | Intro: three name tags, three axes | **3D** X1·X2·X3 → three axes → 400-house point cloud, results first |
| 2 | One row is one point | Ledger table + **3D** (121, 4, 11) point, price as color |
| 3 | Give the vertical axis to the answer | **3D** price y rises onto the x2 position, area–rooms scatter plot |
| 4 | Closest plane (linear regression) | **3D** plane + residual bars, MSE bars |
| 5 | Yes or no (logistic regression) | **3D** S-curve hill, threshold panel 0.5 → 0.3 → 0.7 |
| 6 | Splitting with questions (decision tree) | **3D** two walls → 4 boxes → verdict from asking to the end |
| 7 | Forest vote (random forest) | **3D** layers of three trees → 100-tree vote height, number-of-trees curve |
| 8 | Timeline (sources · history) | **3D** bar timeline |
| 9 | Code and results | Results table, code line highlighted |
| 10 | Summary and trade-offs | **3D** back to the point cloud |

Ending event: pixel confetti, six result cards, and X1·X2·X3 jump up in turn to greet.

## Folder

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

To rebuild: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

To add comic art, place `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9) and rerun `build_page.py`. Without the images, the cover is shown instead.

## Sources

- Original idea: Classical machine learning infographic cards 03–07/60 (supervised learning dataset · linear regression · logistic regression · decision tree · random forest, credited to MindFrame Labs). The original drawings and numbers were not used.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (least squares)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- Art: character pack [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 助手 Haru 的三维实验室 · EP.07 — X1 · X2 · X3 打开的三维世界

> 新成员的名字是 x1、x2、x3，所以浮现出了三条轴。把寄宿屋 400 间标在那个空间里，与果蝇、算盘宝一起，以 3D 坐标观看**监督学习的五个场景**。

- 页面：`index.html`（GitHub Pages，单文件）
- 出场：助手 Haru · 果蝇研究员（负责质疑）· 算盘宝（负责确信），未公开的成员 X1·X2·X3（剪影）作为三条轴的主人出场
- 问题：**用带答案的点，能猜中未见过房子的价格和“贵房”吗？**

## 语言

本系列可以用韩语原版和 6 种外语版阅读。

- 选择方法：可在页面最上方菜单的 🌐 语言选择框或右下角 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次访问韩语页面时，如果浏览器语言是受支持的语言，会自动切换到该语言版本。通过译文地址访问时则直接打开。
- 在地址末尾加上 `?lang=en` 之类即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 核心数字（未见过的 100 间为基准）

| 核心数字 | 画面值 | 复现代码原始值 |
|---|---|---|
| 最近的平面（线性回归）R² | **0.862** | 0.862（MSE 1374.097，平坦底面 10032.292） |
| S 形山丘（逻辑回归，阈值 0.5）猜中比例 | **0.880** | 0.88 |
| 一棵树（一直到底）→ 森林（100 棵）猜中比例 | **0.850 → 0.910** | 0.85 → 0.91 |

其他值：平面 ŷ = 2.268·x1 − 4.151·x3 + 109.385 · 三特征平面 MSE 1360.107 · 示例房 (120 m²，12 年) z 1.099 → 0.750 · 阈值 0.3/0.5/0.7 时判为贵房 40/32/25 间（实际 30 间） · 两个问题的树 学习 0.853 · 未见过的房子 0.890 · 一直到底的树 51 个方块，深度 12，学习 0.997 · 树的数量 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## 数据

**Labtown 寄宿屋 · 示例数据** 400 间（学习 300 · 测试 100）。并非实际行情，而是 `tools/experiment.py` 以种子 6 生成的值。

| 列 | 含义 | 范围 |
|---|---|---|
| x1 | 面积 (m²) | 40 ~ 160 |
| x2 | 房间数 | 1 ~ 5（跟随面积） |
| x3 | 房龄（建成多少年） | 0 ~ 40 |
| y | 价格（百万韩元） | 24 ~ 512 |
| 贵房 | 价格 300 以上记为 1 | 占全部的 0.318 |

价格 = 60 + 1.9·x1 + 12·x2 − 2.6·x3 +（10 年以内加 70）+ 噪声（标准差 30）。因为新房溢价，边界并不能用一条直线全部划分。

## 段落（第 0 号漫画 + 10 段，台词 40 句：Haru 18 · 算盘宝 13 · 果蝇 9）

| # | 段落 | 场景 |
|---|---|---|
| 0 | 漫画看情况 | 漫画 4 张 → 最后一张中 x1·x2·x3 轴生长 |
| 1 | 开场：三个名牌，三条轴 | **3D** X1·X2·X3 → 三条轴 → 400 间点云，先看结果 |
| 2 | 一行就是一个点 | 账本表 + **3D**（121, 4, 11）点，价格用颜色 |
| 3 | 把上方的轴交给答案 | **3D** x2 位置升起价格 y，面积–房间数散点图 |
| 4 | 最近的平面（线性回归） | **3D** 平面 + 残差竖线，MSE 柱状图 |
| 5 | 用是 / 否来判断（逻辑回归） | **3D** S 形山丘，阈值面 0.5 → 0.3 → 0.7 |
| 6 | 用提问来划分（决策树） | **3D** 两堵墙 → 4 个方块 → 一直延伸的判定 |
| 7 | 森林的投票（随机森林） | **3D** 三棵树的层 → 100 棵树投票高度，树数量曲线 |
| 8 | 年表（出处 · 历史） | **3D** 柱状年表 |
| 9 | 代码与结果 | 结果表，代码行高亮 |
| 10 | 总结与代价 | **3D** 回到点云 |

结尾彩蛋：像素彩纸，结果卡片 6 张，X1·X2·X3 依次跳起打招呼。

## 文件夹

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

重新生成：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

要放入漫画图片，请放置 `images/comic/c1_lockers.webp`、`c2_ledger.webp`、`c3_idea.webp`、`c4_axes.webp`（16:9）并重新运行 `build_page.py`。没有图片时会显示封面。

## 出处

- 原创构思：经典机器学习信息图卡片 03~07/60（监督学习数据集 · 线性回归 · 逻辑回归 · 决策树 · 随机森林，MindFrame Labs 标注）。未使用原图的图形、数字或标志。
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805（最小二乘）
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- 插图：角色包 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# 助手ハルの3次元実験室・EP.07 — X1・X2・X3が開いてくれた3次元

> 新しい家族の名前がx1・x2・x3なので、軸が3本浮かびました。下宿400室をその空間に打ち、アバボットとショウジョウバエ研究員と一緒に**教師あり学習の5つの場面**を3D座標で見ます。

- ページ：`index.html`（GitHub Pages、1ファイル）
- 進行：助手ハル・ショウジョウバエ研究員（疑い役）・アバボット（確信役）。未公開の家族X1・X2・X3（シルエット）は3本の軸の持ち主として登場します。
- 問い：**正解の付いた点だけで、初めて見る家の値と「高い家」を当てられるだろうか？**

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方：画面最上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替：韓国語ページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版へ移動します。翻訳版のアドレスから入ればそのまま開きます。
- アドレスの末尾に `?lang=en` のように付ければ、その言語で直接開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 今すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 主要な数字（初めて見る100室基準）

| 主要な数字 | 画面の値 | 再現コードの元の値 |
|---|---|---|
| 最も近い平面（線形回帰）R² | **0.862** | 0.862（MSE 1374.097、平らな床 10032.292） |
| S字の丘（ロジスティック回帰、基準0.5）当たる割合 | **0.880** | 0.88 |
| 木1本（最後まで）→ 森（100本）当たる割合 | **0.850 → 0.910** | 0.85 → 0.91 |

その他の値：平面 ŷ = 2.268·x1 − 4.151·x3 + 109.385・3特徴の平面MSE 1360.107・例の家（120 m²、12年）z 1.099 → 0.750・基準0.3/0.5/0.7で高いと呼んだ家 40/32/25室（実際は30室）・質問2つの木 学習0.853・初めて見る家0.890・最後までの木 箱51個、深さ12、学習0.997・木の数1・3・10・30・100 → 0.850・0.870・0.890・0.900・0.910

## データ

**ラボタウン下宿・サンプルデータ** 400室（学習300・試験100）。実際の相場ではなく、`tools/experiment.py` がシード6で作った値です。

| 列 | 意味 | 範囲 |
|---|---|---|
| x1 | 面積 (m²) | 40 ~ 160 |
| x2 | 部屋数 | 1〜5（面積に沿って増える） |
| x3 | 築年数（建ててから何年か） | 0 ~ 40 |
| y | 価格（百万ウォン） | 24 ~ 512 |
| 高い家 | 価格300以上なら1 | 全体の0.318 |

価格 = 60 + 1.9·x1 + 12·x2 − 2.6·x3 +（築10年未満なら70）+ ノイズ（標準偏差30）。新築のプレミアムがあるので、境界が1本の直線ですべて当たるわけではありません。

## パート（0番の漫画 + 10個、せりふ40：ハル18・アバボット13・ショウジョウバエ9）

| # | パート | 場面 |
|---|---|---|
| 0 | 漫画で見る状況 | 漫画4枚 → 最後の1枚でx1・x2・x3の軸が伸びる |
| 1 | 導入：名札3つ、軸3本 | **3D** X1・X2・X3 → 軸3本 → 400室の点の雲、結果を先に |
| 2 | 1行は1点 | 帳簿の表 + **3D** (121, 4, 11) の点、価格は色 |
| 3 | 上の軸を正解へ | **3D** x2の位置に価格yが上がる、面積と部屋数の散布図 |
| 4 | 最も近い平面（線形回帰） | **3D** 平面 + 残差の棒、MSEの棒 |
| 5 | はい・いいえで（ロジスティック回帰） | **3D** S字の丘、基準の板 0.5 → 0.3 → 0.7 |
| 6 | 質問で分ける（決定木） | **3D** 壁2枚 → 箱4個 → 最後まで増やした判定 |
| 7 | 森の投票（ランダムフォレスト） | **3D** 木3本の層 → 100本の投票の高さ、木の数の曲線 |
| 8 | 年表（出典・歴史） | **3D** 棒の年表 |
| 9 | コードと結果 | 結果の表、コード行を強調 |
| 10 | まとめと代償 | **3D** 点の雲に戻る |

エンディング：ドット絵の紙吹雪、結果カード6枚、X1・X2・X3が順番に跳ねて挨拶。

## フォルダ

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

作り直し：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

漫画の絵を入れるには `images/comic/c1_lockers.webp`、`c2_ledger.webp`、`c3_idea.webp`、`c4_axes.webp`（16:9）を置いて `build_page.py` を再実行します。絵がない場合は表紙が代わりに出ます。

## 出典

- 原案：古典機械学習インフォグラフィックカード03〜07/60（教師ありデータセット・線形回帰・ロジスティック回帰・決定木・ランダムフォレスト、MindFrame Labs表記）。原図の絵・数字・ロゴは使っていません。
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805（最小二乗法）
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- 絵：キャラクターパック [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Yordamchi Haru 3D laboratoriyasi · EP.07 — X1 · X2 · X3 ochgan 3D

> Yangi oila aʼzolari nomi x1, x2, x3 boʻlgani uchun uchta oʻq tasavvur qilindi. 400 ta uyni shu fazoga joylab, Meva pashshasi va AbaBot bilan **nazoratli oʻrganishning besh sahnasini** 3D koordinatalarda koʻramiz.

- Sahifa: `index.html` (GitHub Pages, bitta fayl)
- Ishtirokchilar: yordamchi Haru · Meva pashshasi tadqiqotchisi (shubha boʻyicha) · AbaBot (ishonch boʻyicha), noma'lum oila aʼzolari X1·X2·X3 (silueti) uch oʻqning egasi sifatida chiqadi
- Savol: **javobi yozilgan nuqtalar bilan koʻrinmagan uyning narxini va «qimmat uy»ni topish mumkinmi?**

## Til

Bu seriya koreys asl nusxasi va 6 ta chet el tilidagi nashrda koʻrish mumkin.

- Tanlash: sahifa yuqoridagi menyudagi 🌐 til tanlovchi yoki pastki oʻng burchakdagi 🌐 bannerdan tanlanadi. Tanlangan til brauzerda saqlanadi.
- Avtomatik oʻtish: koreys sahifasiga birinchi marta kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa oʻsha tildagi nashrga oʻtiladi. Tarjima manzili bilan kirilsa, oʻsha joyda ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, oʻsha tilda darhol ochiladi.
- Tilli nashr fayllari `nom.tilkodi.html` koʻrinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy raqamlar (koʻrinmagan 100 uy boʻyicha)

| Asosiy raqamlar | Ekrandagi qiymat | Takrorlash kodidagi asl qiymat |
|---|---|---|
| Eng yaqin tekislik (chiziqli regressiya) R² | **0.862** | 0.862 (MSE 1374.097, tekis tag 10032.292) |
| S-tepalik (logistik regressiya, chegara 0.5) toʻgʻri ulushi | **0.880** | 0.88 |
| Bitta daraxt (oxirigacha) → oʻrmon (100 daraxt) toʻgʻri ulushi | **0.850 → 0.910** | 0.85 → 0.91 |

Boshqa qiymatlar: tekislik ŷ = 2.268·x1 − 4.151·x3 + 109.385 · uch xususiyatli tekislik MSE 1360.107 · namunaviy uy (120 m², 12 yil) z 1.099 → 0.750 · chegara 0.3/0.5/0.7 da qimmat deb atalgan uylar 40/32/25 (haqiqiy 30) · ikki savollik daraxt oʻquvda 0.853 · koʻrinmagan uyda 0.890 · oxirigacha daraxt 51 quti, chuqurlik 12, oʻquv 0.997 · daraxt soni 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## Maʼlumot

**Ranglar uyi qoʻnoqxonasi · namunaviy maʼlumot** 400 uy (oʻquv 300 · sinov 100). Haqiqiy narx emas, `tools/experiment.py` urugʻ 6 bilan yaratgan qiymatlar.

| Ustun | Maʼnosi | Qamrov |
|---|---|---|
| x1 | Maydon (m²) | 40 ~ 160 |
| x2 | Xonalar soni | 1 ~ 5 (maydonga ergashadi) |
| x3 | Yosh (necha yil boʻldi) | 0 ~ 40 |
| y | Narx (million won) | 24 ~ 512 |
| Qimmat uy | Narx 300 yoki undan yuqori boʻlsa 1 | Jami ulushi 0.318 |

Narx = 60 + 1.9·x1 + 12·x2 − 2.6·x3 + (10 yildan kam boʻlsa 70) + shovqin (ogʻish 30). Yangi uy ustamasi tufayli chegara bitta toʻgʻri chiziq bilan hammasini toʻgʻri ajratmaydi.

## Qismlar (0-komiks + 10 ta, 40 replika: Haru 18 · AbaBot 13 · Meva pashshasi 9)

| # | Qism | Sahna |
|---|---|---|
| 0 | Komikslarda vaziyat | 4 komiks → oxirgi kadrda x1·x2·x3 oʻqlari oʻsadi |
| 1 | Kirish: belgi uchta, oʻq uchta | **3D** X1·X2·X3 → oʻqlar uchta → 400 nuqta bulutı, avval natija |
| 2 | Bir qator — bir nuqta | Daftar jadvali + **3D** (121, 4, 11) nuqta, narx rangda |
| 3 | Yuqori oʻqni javobga bering | **3D** x2 oʻrniga narx y koʻtariladi, maydon–xonalar soni tarqalish grafigi |
| 4 | Eng yaqin tekislik (chiziqli regressiya) | **3D** tekislik + qoldiq chiziqlari, MSE ustunlari |
| 5 | Ha · yoʻq bilan (logistik regressiya) | **3D** S-tepalik, chegara taxtasi 0.5 → 0.3 → 0.7 |
| 6 | Savollar bilan ajratish (qaror daraxti) | **3D** ikki devor → 4 ta quti → oxirigacha choʻzilgan hukm |
| 7 | Oʻrmon ovozi (tasodifiy oʻrmon) | **3D** uchta daraxt qavati → 100 daraxt ovozi balandligi, daraxt soni egri chizigʻi |
| 8 | Tarix (manbalar · tarix) | **3D** ustunli tarix chizigʻi |
| 9 | Kod va natija | Natijalar jadvali, kod qatori ajratib koʻrsatiladi |
| 10 | Xulosa va narx | **3D** nuqtalar buluti qaytadi |

Yakuniy hodisa: piksel qogʻoz parchalari, 6 ta natija kartasi, X1·X2·X3 navbat bilan sakrab chiqib salom beradi.

## Papka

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

Qayta yaratish: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Komiks rasmlarini qoʻshish uchun `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9) ni joylang va `build_page.py` ni qayta ishga tushiring. Rasm boʻlmasa muqova koʻrinadi.

## Manba

- Asl gʻoya: klassik mashinaviy oʻrganish infografika kartalari 03~07/60 (nazoratli oʻrganish maʼlumotlari · chiziqli regressiya · logistik regressiya · qaror daraxti · tasodifiy oʻrmon, MindFrame Labs belgisi bilan). Asl rasm, raqam va logotiplar ishlatilmagan.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (eng kichik kvadratlar)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- Rasmlar: personaj toʻplami [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# Трёхмерная лаборатория ассистента Хару · Эп. 07 — Трёхмерный мир, который открыли X1 · X2 · X3

> Имена новых членов семьи — x1, x2, x3, поэтому появились три оси. Размещаем 400 квартир пансиона в этом пространстве и вместе с Дрозофилой и АбаБотом смотрим **пять сцен обучения с учителем** в 3D-координатах.

- Страница: `index.html` (GitHub Pages, один файл)
- Участники: ассистент Хару · Дрозофила-исследователь (отвечает за сомнения) · АбаБот (отвечает за уверенность); новые члены семьи X1·X2·X3 (силуэты) появляются как хозяева трёх осей.
- Вопрос: **можно ли по точкам с ответами угадать значение квартиры, которую видим впервые, и то, дорогая ли она?**

## Язык

Этот сериал доступен на корейском языке (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню — список 🌐 языка, или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом входе на корейскую страницу, если язык браузера поддерживается, открывается версия на нём. Если вы пришли по адресу перевода, он откроется сразу.
- Добавьте в конец адреса, например, `?lang=en`, и страница откроется сразу на этом языке.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Ключевые числа (на 100 квартирах, которые видим впервые)

| Ключевые числа | Значение на экране | Исходное значение из воспроизводимого кода |
|---|---|---|
| Ближайшая плоскость (линейная регрессия) R² | **0.862** | 0.862 (MSE 1374.097, плоский пол 10032.292) |
| S-образный холм (логистическая регрессия, порог 0,5) доля угаданных | **0.880** | 0.88 |
| Одно дерево (до конца) → лес (100 деревьев) доля угаданных | **0.850 → 0.910** | 0.85 → 0.91 |

Прочие значения: плоскость ŷ = 2.268·x1 − 4.151·x3 + 109.385 · MSE плоскости по трём признакам 1360.107 · пример дома (120 м², 12 лет) z 1.099 → 0.750 · при пороге 0.3/0.5/0.7 дорогими названы 40/32/25 домов (на самом деле 30) · дерево по двум вопросам: обучение 0.853 · незнакомые дома 0.890 · дерево до конца: 51 коробка, глубина 12, обучение 0.997 · число деревьев 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## данные

**Пример данных пансиона Лаптаун** — 400 квартир (обучение 300 · проверка 100). Это не реальные цены; значения созданы `tools/experiment.py` с seed 6.

| Столбец | Смысл | Объём |
|---|---|---|
| x1 | Площадь (м²) | 40 ~ 160 |
| x2 | Число комнат | 1 ~ 5 (растёт вместе с площадью) |
| x3 | Возраст (сколько лет зданию) | 0 ~ 40 |
| y | Цена (млн вон) | 24 ~ 512 |
| Дорогая квартира | Цена 300 и выше — 1 | 0.318 от целого |

Цена = 60 + 1,9·x1 + 12·x2 − 2,6·x3 + (если возраст меньше 10 лет, +70) + шум (стандартное отклонение 30). Из-за надбавки за новые дома граница не описывается одной прямой.

## Части (комикс 0 + 10 частей, 40 реплик: Хару 18 · АбаБот 13 · Дрозофила 9)

| # | Часть | Сцена |
|---|---|---|
| 0 | Ситуация в комиксе | Комикс из 4 кадров → в последнем кадре растут оси x1·x2·x3 |
| 1 | Вступление: три бирки, три оси | **3D** X1·X2·X3 → три оси → облако из 400 точек, сначала результат |
| 2 | Одна строка — одна точка | Таблица журнала + **3D** точка (121, 4, 11), цена — цветом |
| 3 | Верхнюю ось — ответу | **3D** на месте x2 поднимается ответ y, диаграмма площадь–число комнат |
| 4 | Ближайшая плоскость (линейная регрессия) | **3D** плоскость + палочки остатков, столбцы MSE |
| 5 | Да · нет (логистическая регрессия) | **3D** S-образный холм, пороговая плоскость 0,5 → 0,3 → 0,7 |
| 6 | Разделение вопросами (решающее дерево) | **3D** две стены → 4 коробки → при продолжении до конца |
| 7 | Голосование леса (случайный лес) | **3D** слои трёх деревьев → высота голосования 100 деревьев, кривая по числу деревьев |
| 8 | Хронология (источники · история) | **3D** столбцовая хронология |
| 9 | Код и результаты | Таблица результатов, подсветка строк кода |
| 10 | Итоги и цена | **3D** возврат к облаку точек |

Финальный эффект: пиксельное конфетти, 6 карточек результатов, X1·X2·X3 по очереди подпрыгивают и прощаются.

## Папка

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

Пересборка: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Чтобы добавить рисунки комикса, положите `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9) и запустите `build_page.py` снова. Если рисунков нет, вместо них показывается обложка.

## Источник

- Идея оригинала: карточка 03–07/60 инфографики по классическому машинному обучению (наборы данных для обучения с учителем · линейная регрессия · логистическая регрессия · решающее дерево · случайный лес, обозначение MindFrame Labs). Оригинальные рисунки и цифры не использованы.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (метод наименьших квадратов)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- Рисунки: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm 3 chiều của trợ lý Haru · EP.07 — Không gian 3 chiều do X1 · X2 · X3 mở ra

> Vì tên thành viên mới là x1, x2, x3 nên ba trục hiện ra. Rải 400 căn nhà trọ vào không gian đó, cùng Ruồi giấm và AbaBot xem **năm cảnh học có giám sát** dưới dạng tọa độ 3D.

- Trang: `index.html` (GitHub Pages, một tệp)
- Nhân vật: trợ lý Haru · Nhà nghiên cứu Ruồi giấm (phụ trách hoài nghi) · AbaBot (phụ trách tin chắc), thành viên bí mật X1·X2·X3 (bóng đen) xuất hiện làm chủ ba trục
- Câu hỏi: **Từ các điểm có đáp án, có thể đoán giá và 'nhà đắt' của căn chưa từng thấy không?**

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản dịch.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự chuyển: lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Con số chính (trên 100 căn chưa thấy)

| Con số chính | Giá trị trên màn hình | Giá trị gốc của mã tái hiện |
|---|---|---|
| Mặt phẳng gần nhất (hồi quy tuyến tính) R² | **0.862** | 0.862 (MSE 1374.097, nền phẳng 10032.292) |
| Đồi chữ S (hồi quy logistic, ngưỡng 0.5) tỷ lệ đúng | **0.880** | 0.88 |
| Một cây (đến cùng) → rừng (100 cây) tỷ lệ đúng | **0.850 → 0.910** | 0.85 → 0.91 |

Các giá trị khác: mặt phẳng ŷ = 2.268·x1 − 4.151·x3 + 109.385 · MSE mặt phẳng ba đặc trưng 1360.107 · căn ví dụ (120 m², 12 năm) z 1.099 → 0.750 · số nhà gọi là đắt ở ngưỡng 0.3/0.5/0.7 là 40/32/25 căn (thực tế 30) · cây hai câu hỏi học 0.853 · chưa thấy 0.890 · cây đến cùng 51 hộp, sâu 12, học 0.997 · số cây 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## Dữ liệu

**Dữ liệu ví dụ nhà trọ Lab Town** 400 căn (học 300 · thi 100). Không phải giá thị trường thật mà là giá trị do `tools/experiment.py` tạo với seed 6.

| Cột | Ý nghĩa | Phạm vi |
|---|---|---|
| x1 | Diện tích (m²) | 40 ~ 160 |
| x2 | Số phòng | 1 ~ 5 (đi theo diện tích) |
| x3 | Năm xây (đã xây bao nhiêu năm) | 0 ~ 40 |
| y | Giá (triệu won) | 24 ~ 512 |
| Nhà đắt | Giá từ 300 trở lên là 1 | 0.318 tổng số |

Giá = 60 + 1.9·x1 + 12·x2 − 2.6·x3 + (dưới 10 năm thì +70) + nhiễu (độ lệch chuẩn 30). Do phí cao cấp của nhà mới, ranh giới không khớp hết bằng một đường thẳng.

## Phần (truyện tranh 0 + 10 phần, 40 lời thoại: Haru 18 · AbaBot 13 · Ruồi giấm 9)

| # | Phần | Cảnh |
|---|---|---|
| 0 | Tình huống qua truyện tranh | Truyện tranh 4 tranh → tranh cuối trục x1·x2·x3 mọc ra |
| 1 | Mở đầu: ba thẻ tên, ba trục | **3D** X1·X2·X3 → ba trục → đám mây 400 căn, kết quả trước |
| 2 | Một hàng là một điểm | Bảng sổ + **3D** điểm (121, 4, 11), giá bằng màu |
| 3 | Trục trên dành cho đáp án | **3D** giá y nhảy lên vị trí x2, biểu đồ phân tán diện tích–số phòng |
| 4 | Mặt phẳng gần nhất (hồi quy tuyến tính) | **3D** mặt phẳng + thanh phần dư, cột MSE |
| 5 | Có hay không bằng (hồi quy logistic) | **3D** đồi chữ S, bảng ngưỡng 0.5 → 0.3 → 0.7 |
| 6 | Chia bằng câu hỏi (cây quyết định) | **3D** hai bức tường → 4 hộp → phán đoán khi kéo đến cùng |
| 7 | Bỏ phiếu của rừng (rừng ngẫu nhiên) | **3D** ba tầng cây → cột bỏ phiếu 100 cây, đường số cây |
| 8 | Dòng thời gian (nguồn · lịch sử) | **3D** dòng thời gian dạng cột |
| 9 | Mã và kết quả | Bảng kết quả, đánh dấu dòng mã |
| 10 | Tổng kết và cái giá | **3D** quay về đám mây điểm |

Sự kiện kết thúc: giấy màu pixel, 6 thẻ kết quả, X1·X2·X3 lần lượt nhảy lên chào.

## Thư mục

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

Tạo lại: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Để thêm tranh truyện, đặt `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9) rồi chạy lại `build_page.py`. Nếu thiếu tranh, ảnh bìa sẽ hiện thay.

## Nguồn

- Ý tưởng gốc: thẻ infographic học máy cổ điển 03~07/60 (tập dữ liệu học có giám sát · hồi quy tuyến tính · hồi quy logistic · cây quyết định · rừng ngẫu nhiên, ghi công MindFrame Labs). Không dùng hình, số hay logo gốc.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (bình phương tối thiểu)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- Hình: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Yordamchi Haru 3D laboratoriyasi · EP.07 — X1 · X2 · X3 ochgan 3D

> Yangi oila aʼzolari nomi x1, x2, x3 boʻlgani uchun uchta oʻq tasavvur qilindi. 400 ta uyni shu fazoga joylab, Meva pashshasi va AbaBot bilan **nazoratli oʻrganishning besh sahnasini** 3D koordinatalarda koʻramiz.

- Sahifa: `index.html` (GitHub Pages, bitta fayl)
- Ishtirokchilar: yordamchi Haru · Meva pashshasi tadqiqotchisi (shubha boʻyicha) · AbaBot (ishonch boʻyicha), noma'lum oila aʼzolari X1·X2·X3 (silueti) uch oʻqning egasi sifatida chiqadi
- Savol: **javobi yozilgan nuqtalar bilan koʻrinmagan uyning narxini va «qimmat uy»ni topish mumkinmi?**

## Til

Bu seriya koreys asl nusxasi va 6 ta chet el tilidagi nashrda koʻrish mumkin.

- Tanlash: sahifa yuqoridagi menyudagi 🌐 til tanlovchi yoki pastki oʻng burchakdagi 🌐 bannerdan tanlanadi. Tanlangan til brauzerda saqlanadi.
- Avtomatik oʻtish: koreys sahifasiga birinchi marta kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa oʻsha tildagi nashrga oʻtiladi. Tarjima manzili bilan kirilsa, oʻsha joyda ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, oʻsha tilda darhol ochiladi.
- Tilli nashr fayllari `nom.tilkodi.html` koʻrinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy raqamlar (koʻrinmagan 100 uy boʻyicha)

| Asosiy raqamlar | Ekrandagi qiymat | Takrorlash kodidagi asl qiymat |
|---|---|---|
| Eng yaqin tekislik (chiziqli regressiya) R² | **0.862** | 0.862 (MSE 1374.097, tekis tag 10032.292) |
| S-tepalik (logistik regressiya, chegara 0.5) toʻgʻri ulushi | **0.880** | 0.88 |
| Bitta daraxt (oxirigacha) → oʻrmon (100 daraxt) toʻgʻri ulushi | **0.850 → 0.910** | 0.85 → 0.91 |

Boshqa qiymatlar: tekislik ŷ = 2.268·x1 − 4.151·x3 + 109.385 · uch xususiyatli tekislik MSE 1360.107 · namunaviy uy (120 m², 12 yil) z 1.099 → 0.750 · chegara 0.3/0.5/0.7 da qimmat deb atalgan uylar 40/32/25 (haqiqiy 30) · ikki savollik daraxt oʻquvda 0.853 · koʻrinmagan uyda 0.890 · oxirigacha daraxt 51 quti, chuqurlik 12, oʻquv 0.997 · daraxt soni 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## Maʼlumot

**Ranglar uyi qoʻnoqxonasi · namunaviy maʼlumot** 400 uy (oʻquv 300 · sinov 100). Haqiqiy narx emas, `tools/experiment.py` urugʻ 6 bilan yaratgan qiymatlar.

| Ustun | Maʼnosi | Qamrov |
|---|---|---|
| x1 | Maydon (m²) | 40 ~ 160 |
| x2 | Xonalar soni | 1 ~ 5 (maydonga ergashadi) |
| x3 | Yosh (necha yil boʻldi) | 0 ~ 40 |
| y | Narx (million won) | 24 ~ 512 |
| Qimmat uy | Narx 300 yoki undan yuqori boʻlsa 1 | Jami ulushi 0.318 |

Narx = 60 + 1.9·x1 + 12·x2 − 2.6·x3 + (10 yildan kam boʻlsa 70) + shovqin (ogʻish 30). Yangi uy ustamasi tufayli chegara bitta toʻgʻri chiziq bilan hammasini toʻgʻri ajratmaydi.

## Qismlar (0-komiks + 10 ta, 40 replika: Haru 18 · AbaBot 13 · Meva pashshasi 9)

| # | Qism | Sahna |
|---|---|---|
| 0 | Komikslarda vaziyat | 4 komiks → oxirgi kadrda x1·x2·x3 oʻqlari oʻsadi |
| 1 | Kirish: belgi uchta, oʻq uchta | **3D** X1·X2·X3 → oʻqlar uchta → 400 nuqta bulutı, avval natija |
| 2 | Bir qator — bir nuqta | Daftar jadvali + **3D** (121, 4, 11) nuqta, narx rangda |
| 3 | Yuqori oʻqni javobga bering | **3D** x2 oʻrniga narx y koʻtariladi, maydon–xonalar soni tarqalish grafigi |
| 4 | Eng yaqin tekislik (chiziqli regressiya) | **3D** tekislik + qoldiq chiziqlari, MSE ustunlari |
| 5 | Ha · yoʻq bilan (logistik regressiya) | **3D** S-tepalik, chegara taxtasi 0.5 → 0.3 → 0.7 |
| 6 | Savollar bilan ajratish (qaror daraxti) | **3D** ikki devor → 4 ta quti → oxirigacha choʻzilgan hukm |
| 7 | Oʻrmon ovozi (tasodifiy oʻrmon) | **3D** uchta daraxt qavati → 100 daraxt ovozi balandligi, daraxt soni egri chizigʻi |
| 8 | Tarix (manbalar · tarix) | **3D** ustunli tarix chizigʻi |
| 9 | Kod va natija | Natijalar jadvali, kod qatori ajratib koʻrsatiladi |
| 10 | Xulosa va narx | **3D** nuqtalar buluti qaytadi |

Yakuniy hodisa: piksel qogʻoz parchalari, 6 ta natija kartasi, X1·X2·X3 navbat bilan sakrab chiqib salom beradi.

## Papka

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

Qayta yaratish: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Komiks rasmlarini qoʻshish uchun `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9) ni joylang va `build_page.py` ni qayta ishga tushiring. Rasm boʻlmasa muqova koʻrinadi.

## Manba

- Asl gʻoya: klassik mashinaviy oʻrganish infografika kartalari 03~07/60 (nazoratli oʻrganish maʼlumotlari · chiziqli regressiya · logistik regressiya · qaror daraxti · tasodifiy oʻrmon, MindFrame Labs belgisi bilan). Asl rasm, raqam va logotiplar ishlatilmagan.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (eng kichik kvadratlar)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- Rasmlar: personaj toʻplami [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

# Assistant Haru's 3D Lab · EP.07 — The 3D World Opened by X1 · X2 · X3

> The new members' names are x1, x2, x3, so three axes came to mind. We plot 400 boarding houses in that space and, together with the Fruit Fly Researcher and AbaBot, look at **five scenes of supervised learning** as 3D coordinates.

- Page: `index.html` (GitHub Pages, one file)
- Cast: Assistant Haru · Fruit Fly Researcher (doubt) · AbaBot (certainty); the unrevealed members X1·X2·X3 (silhouettes) appear as owners of the three axes
- Question: **With points that have answers attached, can we predict the value of an unseen house and whether it is 'expensive'?**

## Language

This series is available in the Korean original and six foreign-language editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered by the browser.
- Auto-switch: when you first visit the Korean page, if your browser language is supported, it switches to that language edition. If you open a translated address, it opens as is.
- Add `?lang=en` to the end of the address to open directly in that language.
- Language edition files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Key numbers (based on the 100 unseen houses)

| Key numbers | On-screen value | Original value from the reproduction code |
|---|---|---|
| Closest plane (linear regression) R² | **0.862** | 0.862 (MSE 1374.097, flat floor 10032.292) |
| S-curve hill (logistic regression, threshold 0.5) hit rate | **0.880** | 0.88 |
| One tree (to the end) → forest (100 trees) hit rate | **0.850 → 0.910** | 0.85 → 0.91 |

Other values: plane ŷ = 2.268·x1 − 4.151·x3 + 109.385 · three-feature plane MSE 1360.107 · example house (120 m², 12 years) z 1.099 → 0.750 · houses called expensive at thresholds 0.3/0.5/0.7: 40/32/25 (actual 30) · two-question tree training 0.853 · unseen houses 0.890 · to-the-end tree 51 boxes, depth 12, training 0.997 · number of trees 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## Data

**Rap Town boarding houses · example data** 400 houses (300 training · 100 test). These are not actual market prices; they are values generated by `tools/experiment.py` with seed 6.

| Column | Meaning | Scope |
|---|---|---|
| x1 | Area (m²) | 40 ~ 160 |
| x2 | Number of rooms | 1 to 5 (follows the area) |
| x3 | Age (years since built) | 0 ~ 40 |
| y | Price (million won) | 24 ~ 512 |
| Expensive house | 1 if price is 300 or more | 0.318 of all houses |

Price = 60 + 1.9·x1 + 12·x2 − 2.6·x3 + (70 if under 10 years) + noise (standard deviation 30). Because of the new-home premium, a single straight boundary does not fit everything.

## Parts (comic 0 + 10 items, 40 lines: Haru 18 · AbaBot 13 · Fruit Fly 9)

| # | Part | Scene |
|---|---|---|
| 0 | The situation in comics | Four comic panels → in the last panel, the x1·x2·x3 axes grow |
| 1 | Intro: three name tags, three axes | **3D** X1·X2·X3 → three axes → 400-house point cloud, results first |
| 2 | One row is one point | Ledger table + **3D** (121, 4, 11) point, price as color |
| 3 | Give the vertical axis to the answer | **3D** price y rises onto the x2 position, area–rooms scatter plot |
| 4 | Closest plane (linear regression) | **3D** plane + residual bars, MSE bars |
| 5 | Yes or no (logistic regression) | **3D** S-curve hill, threshold panel 0.5 → 0.3 → 0.7 |
| 6 | Splitting with questions (decision tree) | **3D** two walls → 4 boxes → verdict from asking to the end |
| 7 | Forest vote (random forest) | **3D** layers of three trees → 100-tree vote height, number-of-trees curve |
| 8 | Timeline (sources · history) | **3D** bar timeline |
| 9 | Code and results | Results table, code line highlighted |
| 10 | Summary and trade-offs | **3D** back to the point cloud |

Ending event: pixel confetti, six result cards, and X1·X2·X3 jump up in turn to greet.

## Folder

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

To rebuild: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

To add comic art, place `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9) and rerun `build_page.py`. Without the images, the cover is shown instead.

## Sources

- Original idea: Classical machine learning infographic cards 03–07/60 (supervised learning dataset · linear regression · logistic regression · decision tree · random forest, credited to MindFrame Labs). The original drawings and numbers were not used.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (least squares)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- Art: character pack [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 助手 Haru 的三维实验室 · EP.07 — X1 · X2 · X3 打开的三维世界

> 新成员的名字是 x1、x2、x3，所以浮现出了三条轴。把寄宿屋 400 间标在那个空间里，与果蝇、算盘宝一起，以 3D 坐标观看**监督学习的五个场景**。

- 页面：`index.html`（GitHub Pages，单文件）
- 出场：助手 Haru · 果蝇研究员（负责质疑）· 算盘宝（负责确信），未公开的成员 X1·X2·X3（剪影）作为三条轴的主人出场
- 问题：**用带答案的点，能猜中未见过房子的价格和“贵房”吗？**

## 语言

本系列可以用韩语原版和 6 种外语版阅读。

- 选择方法：可在页面最上方菜单的 🌐 语言选择框或右下角 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次访问韩语页面时，如果浏览器语言是受支持的语言，会自动切换到该语言版本。通过译文地址访问时则直接打开。
- 在地址末尾加上 `?lang=en` 之类即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 核心数字（未见过的 100 间为基准）

| 核心数字 | 画面值 | 复现代码原始值 |
|---|---|---|
| 最近的平面（线性回归）R² | **0.862** | 0.862（MSE 1374.097，平坦底面 10032.292） |
| S 形山丘（逻辑回归，阈值 0.5）猜中比例 | **0.880** | 0.88 |
| 一棵树（一直到底）→ 森林（100 棵）猜中比例 | **0.850 → 0.910** | 0.85 → 0.91 |

其他值：平面 ŷ = 2.268·x1 − 4.151·x3 + 109.385 · 三特征平面 MSE 1360.107 · 示例房 (120 m²，12 年) z 1.099 → 0.750 · 阈值 0.3/0.5/0.7 时判为贵房 40/32/25 间（实际 30 间） · 两个问题的树 学习 0.853 · 未见过的房子 0.890 · 一直到底的树 51 个方块，深度 12，学习 0.997 · 树的数量 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## 数据

**Labtown 寄宿屋 · 示例数据** 400 间（学习 300 · 测试 100）。并非实际行情，而是 `tools/experiment.py` 以种子 6 生成的值。

| 列 | 含义 | 范围 |
|---|---|---|
| x1 | 面积 (m²) | 40 ~ 160 |
| x2 | 房间数 | 1 ~ 5（跟随面积） |
| x3 | 房龄（建成多少年） | 0 ~ 40 |
| y | 价格（百万韩元） | 24 ~ 512 |
| 贵房 | 价格 300 以上记为 1 | 占全部的 0.318 |

价格 = 60 + 1.9·x1 + 12·x2 − 2.6·x3 +（10 年以内加 70）+ 噪声（标准差 30）。因为新房溢价，边界并不能用一条直线全部划分。

## 段落（第 0 号漫画 + 10 段，台词 40 句：Haru 18 · 算盘宝 13 · 果蝇 9）

| # | 段落 | 场景 |
|---|---|---|
| 0 | 漫画看情况 | 漫画 4 张 → 最后一张中 x1·x2·x3 轴生长 |
| 1 | 开场：三个名牌，三条轴 | **3D** X1·X2·X3 → 三条轴 → 400 间点云，先看结果 |
| 2 | 一行就是一个点 | 账本表 + **3D**（121, 4, 11）点，价格用颜色 |
| 3 | 把上方的轴交给答案 | **3D** x2 位置升起价格 y，面积–房间数散点图 |
| 4 | 最近的平面（线性回归） | **3D** 平面 + 残差竖线，MSE 柱状图 |
| 5 | 用是 / 否来判断（逻辑回归） | **3D** S 形山丘，阈值面 0.5 → 0.3 → 0.7 |
| 6 | 用提问来划分（决策树） | **3D** 两堵墙 → 4 个方块 → 一直延伸的判定 |
| 7 | 森林的投票（随机森林） | **3D** 三棵树的层 → 100 棵树投票高度，树数量曲线 |
| 8 | 年表（出处 · 历史） | **3D** 柱状年表 |
| 9 | 代码与结果 | 结果表，代码行高亮 |
| 10 | 总结与代价 | **3D** 回到点云 |

结尾彩蛋：像素彩纸，结果卡片 6 张，X1·X2·X3 依次跳起打招呼。

## 文件夹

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

重新生成：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

要放入漫画图片，请放置 `images/comic/c1_lockers.webp`、`c2_ledger.webp`、`c3_idea.webp`、`c4_axes.webp`（16:9）并重新运行 `build_page.py`。没有图片时会显示封面。

## 出处

- 原创构思：经典机器学习信息图卡片 03~07/60（监督学习数据集 · 线性回归 · 逻辑回归 · 决策树 · 随机森林，MindFrame Labs 标注）。未使用原图的图形、数字或标志。
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805（最小二乘）
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- 插图：角色包 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# 助手ハルの3次元実験室・EP.07 — X1・X2・X3が開いてくれた3次元

> 新しい家族の名前がx1・x2・x3なので、軸が3本浮かびました。下宿400室をその空間に打ち、アバボットとショウジョウバエ研究員と一緒に**教師あり学習の5つの場面**を3D座標で見ます。

- ページ：`index.html`（GitHub Pages、1ファイル）
- 進行：助手ハル・ショウジョウバエ研究員（疑い役）・アバボット（確信役）。未公開の家族X1・X2・X3（シルエット）は3本の軸の持ち主として登場します。
- 問い：**正解の付いた点だけで、初めて見る家の値と「高い家」を当てられるだろうか？**

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方：画面最上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替：韓国語ページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版へ移動します。翻訳版のアドレスから入ればそのまま開きます。
- アドレスの末尾に `?lang=en` のように付ければ、その言語で直接開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 今すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 主要な数字（初めて見る100室基準）

| 主要な数字 | 画面の値 | 再現コードの元の値 |
|---|---|---|
| 最も近い平面（線形回帰）R² | **0.862** | 0.862（MSE 1374.097、平らな床 10032.292） |
| S字の丘（ロジスティック回帰、基準0.5）当たる割合 | **0.880** | 0.88 |
| 木1本（最後まで）→ 森（100本）当たる割合 | **0.850 → 0.910** | 0.85 → 0.91 |

その他の値：平面 ŷ = 2.268·x1 − 4.151·x3 + 109.385・3特徴の平面MSE 1360.107・例の家（120 m²、12年）z 1.099 → 0.750・基準0.3/0.5/0.7で高いと呼んだ家 40/32/25室（実際は30室）・質問2つの木 学習0.853・初めて見る家0.890・最後までの木 箱51個、深さ12、学習0.997・木の数1・3・10・30・100 → 0.850・0.870・0.890・0.900・0.910

## データ

**ラボタウン下宿・サンプルデータ** 400室（学習300・試験100）。実際の相場ではなく、`tools/experiment.py` がシード6で作った値です。

| 列 | 意味 | 範囲 |
|---|---|---|
| x1 | 面積 (m²) | 40 ~ 160 |
| x2 | 部屋数 | 1〜5（面積に沿って増える） |
| x3 | 築年数（建ててから何年か） | 0 ~ 40 |
| y | 価格（百万ウォン） | 24 ~ 512 |
| 高い家 | 価格300以上なら1 | 全体の0.318 |

価格 = 60 + 1.9·x1 + 12·x2 − 2.6·x3 +（築10年未満なら70）+ ノイズ（標準偏差30）。新築のプレミアムがあるので、境界が1本の直線ですべて当たるわけではありません。

## パート（0番の漫画 + 10個、せりふ40：ハル18・アバボット13・ショウジョウバエ9）

| # | パート | 場面 |
|---|---|---|
| 0 | 漫画で見る状況 | 漫画4枚 → 最後の1枚でx1・x2・x3の軸が伸びる |
| 1 | 導入：名札3つ、軸3本 | **3D** X1・X2・X3 → 軸3本 → 400室の点の雲、結果を先に |
| 2 | 1行は1点 | 帳簿の表 + **3D** (121, 4, 11) の点、価格は色 |
| 3 | 上の軸を正解へ | **3D** x2の位置に価格yが上がる、面積と部屋数の散布図 |
| 4 | 最も近い平面（線形回帰） | **3D** 平面 + 残差の棒、MSEの棒 |
| 5 | はい・いいえで（ロジスティック回帰） | **3D** S字の丘、基準の板 0.5 → 0.3 → 0.7 |
| 6 | 質問で分ける（決定木） | **3D** 壁2枚 → 箱4個 → 最後まで増やした判定 |
| 7 | 森の投票（ランダムフォレスト） | **3D** 木3本の層 → 100本の投票の高さ、木の数の曲線 |
| 8 | 年表（出典・歴史） | **3D** 棒の年表 |
| 9 | コードと結果 | 結果の表、コード行を強調 |
| 10 | まとめと代償 | **3D** 点の雲に戻る |

エンディング：ドット絵の紙吹雪、結果カード6枚、X1・X2・X3が順番に跳ねて挨拶。

## フォルダ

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

作り直し：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

漫画の絵を入れるには `images/comic/c1_lockers.webp`、`c2_ledger.webp`、`c3_idea.webp`、`c4_axes.webp`（16:9）を置いて `build_page.py` を再実行します。絵がない場合は表紙が代わりに出ます。

## 出典

- 原案：古典機械学習インフォグラフィックカード03〜07/60（教師ありデータセット・線形回帰・ロジスティック回帰・決定木・ランダムフォレスト、MindFrame Labs表記）。原図の絵・数字・ロゴは使っていません。
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805（最小二乗法）
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- 絵：キャラクターパック [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Yordamchi Haru 3D laboratoriyasi · EP.07 — X1 · X2 · X3 ochgan 3D

> Yangi oila aʼzolari nomi x1, x2, x3 boʻlgani uchun uchta oʻq tasavvur qilindi. 400 ta uyni shu fazoga joylab, Meva pashshasi va AbaBot bilan **nazoratli oʻrganishning besh sahnasini** 3D koordinatalarda koʻramiz.

- Sahifa: `index.html` (GitHub Pages, bitta fayl)
- Ishtirokchilar: yordamchi Haru · Meva pashshasi tadqiqotchisi (shubha boʻyicha) · AbaBot (ishonch boʻyicha), noma'lum oila aʼzolari X1·X2·X3 (silueti) uch oʻqning egasi sifatida chiqadi
- Savol: **javobi yozilgan nuqtalar bilan koʻrinmagan uyning narxini va «qimmat uy»ni topish mumkinmi?**

## Til

Bu seriya koreys asl nusxasi va 6 ta chet el tilidagi nashrda koʻrish mumkin.

- Tanlash: sahifa yuqoridagi menyudagi 🌐 til tanlovchi yoki pastki oʻng burchakdagi 🌐 bannerdan tanlanadi. Tanlangan til brauzerda saqlanadi.
- Avtomatik oʻtish: koreys sahifasiga birinchi marta kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa oʻsha tildagi nashrga oʻtiladi. Tarjima manzili bilan kirilsa, oʻsha joyda ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, oʻsha tilda darhol ochiladi.
- Tilli nashr fayllari `nom.tilkodi.html` koʻrinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy raqamlar (koʻrinmagan 100 uy boʻyicha)

| Asosiy raqamlar | Ekrandagi qiymat | Takrorlash kodidagi asl qiymat |
|---|---|---|
| Eng yaqin tekislik (chiziqli regressiya) R² | **0.862** | 0.862 (MSE 1374.097, tekis tag 10032.292) |
| S-tepalik (logistik regressiya, chegara 0.5) toʻgʻri ulushi | **0.880** | 0.88 |
| Bitta daraxt (oxirigacha) → oʻrmon (100 daraxt) toʻgʻri ulushi | **0.850 → 0.910** | 0.85 → 0.91 |

Boshqa qiymatlar: tekislik ŷ = 2.268·x1 − 4.151·x3 + 109.385 · uch xususiyatli tekislik MSE 1360.107 · namunaviy uy (120 m², 12 yil) z 1.099 → 0.750 · chegara 0.3/0.5/0.7 da qimmat deb atalgan uylar 40/32/25 (haqiqiy 30) · ikki savollik daraxt oʻquvda 0.853 · koʻrinmagan uyda 0.890 · oxirigacha daraxt 51 quti, chuqurlik 12, oʻquv 0.997 · daraxt soni 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## Maʼlumot

**Ranglar uyi qoʻnoqxonasi · namunaviy maʼlumot** 400 uy (oʻquv 300 · sinov 100). Haqiqiy narx emas, `tools/experiment.py` urugʻ 6 bilan yaratgan qiymatlar.

| Ustun | Maʼnosi | Qamrov |
|---|---|---|
| x1 | Maydon (m²) | 40 ~ 160 |
| x2 | Xonalar soni | 1 ~ 5 (maydonga ergashadi) |
| x3 | Yosh (necha yil boʻldi) | 0 ~ 40 |
| y | Narx (million won) | 24 ~ 512 |
| Qimmat uy | Narx 300 yoki undan yuqori boʻlsa 1 | Jami ulushi 0.318 |

Narx = 60 + 1.9·x1 + 12·x2 − 2.6·x3 + (10 yildan kam boʻlsa 70) + shovqin (ogʻish 30). Yangi uy ustamasi tufayli chegara bitta toʻgʻri chiziq bilan hammasini toʻgʻri ajratmaydi.

## Qismlar (0-komiks + 10 ta, 40 replika: Haru 18 · AbaBot 13 · Meva pashshasi 9)

| # | Qism | Sahna |
|---|---|---|
| 0 | Komikslarda vaziyat | 4 komiks → oxirgi kadrda x1·x2·x3 oʻqlari oʻsadi |
| 1 | Kirish: belgi uchta, oʻq uchta | **3D** X1·X2·X3 → oʻqlar uchta → 400 nuqta bulutı, avval natija |
| 2 | Bir qator — bir nuqta | Daftar jadvali + **3D** (121, 4, 11) nuqta, narx rangda |
| 3 | Yuqori oʻqni javobga bering | **3D** x2 oʻrniga narx y koʻtariladi, maydon–xonalar soni tarqalish grafigi |
| 4 | Eng yaqin tekislik (chiziqli regressiya) | **3D** tekislik + qoldiq chiziqlari, MSE ustunlari |
| 5 | Ha · yoʻq bilan (logistik regressiya) | **3D** S-tepalik, chegara taxtasi 0.5 → 0.3 → 0.7 |
| 6 | Savollar bilan ajratish (qaror daraxti) | **3D** ikki devor → 4 ta quti → oxirigacha choʻzilgan hukm |
| 7 | Oʻrmon ovozi (tasodifiy oʻrmon) | **3D** uchta daraxt qavati → 100 daraxt ovozi balandligi, daraxt soni egri chizigʻi |
| 8 | Tarix (manbalar · tarix) | **3D** ustunli tarix chizigʻi |
| 9 | Kod va natija | Natijalar jadvali, kod qatori ajratib koʻrsatiladi |
| 10 | Xulosa va narx | **3D** nuqtalar buluti qaytadi |

Yakuniy hodisa: piksel qogʻoz parchalari, 6 ta natija kartasi, X1·X2·X3 navbat bilan sakrab chiqib salom beradi.

## Papka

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

Qayta yaratish: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Komiks rasmlarini qoʻshish uchun `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9) ni joylang va `build_page.py` ni qayta ishga tushiring. Rasm boʻlmasa muqova koʻrinadi.

## Manba

- Asl gʻoya: klassik mashinaviy oʻrganish infografika kartalari 03~07/60 (nazoratli oʻrganish maʼlumotlari · chiziqli regressiya · logistik regressiya · qaror daraxti · tasodifiy oʻrmon, MindFrame Labs belgisi bilan). Asl rasm, raqam va logotiplar ishlatilmagan.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (eng kichik kvadratlar)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- Rasmlar: personaj toʻplami [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# Трёхмерная лаборатория ассистента Хару · Эп. 07 — Трёхмерный мир, который открыли X1 · X2 · X3

> Имена новых членов семьи — x1, x2, x3, поэтому появились три оси. Размещаем 400 квартир пансиона в этом пространстве и вместе с Дрозофилой и АбаБотом смотрим **пять сцен обучения с учителем** в 3D-координатах.

- Страница: `index.html` (GitHub Pages, один файл)
- Участники: ассистент Хару · Дрозофила-исследователь (отвечает за сомнения) · АбаБот (отвечает за уверенность); новые члены семьи X1·X2·X3 (силуэты) появляются как хозяева трёх осей.
- Вопрос: **можно ли по точкам с ответами угадать значение квартиры, которую видим впервые, и то, дорогая ли она?**

## Язык

Этот сериал доступен на корейском языке (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню — список 🌐 языка, или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом входе на корейскую страницу, если язык браузера поддерживается, открывается версия на нём. Если вы пришли по адресу перевода, он откроется сразу.
- Добавьте в конец адреса, например, `?lang=en`, и страница откроется сразу на этом языке.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Ключевые числа (на 100 квартирах, которые видим впервые)

| Ключевые числа | Значение на экране | Исходное значение из воспроизводимого кода |
|---|---|---|
| Ближайшая плоскость (линейная регрессия) R² | **0.862** | 0.862 (MSE 1374.097, плоский пол 10032.292) |
| S-образный холм (логистическая регрессия, порог 0,5) доля угаданных | **0.880** | 0.88 |
| Одно дерево (до конца) → лес (100 деревьев) доля угаданных | **0.850 → 0.910** | 0.85 → 0.91 |

Прочие значения: плоскость ŷ = 2.268·x1 − 4.151·x3 + 109.385 · MSE плоскости по трём признакам 1360.107 · пример дома (120 м², 12 лет) z 1.099 → 0.750 · при пороге 0.3/0.5/0.7 дорогими названы 40/32/25 домов (на самом деле 30) · дерево по двум вопросам: обучение 0.853 · незнакомые дома 0.890 · дерево до конца: 51 коробка, глубина 12, обучение 0.997 · число деревьев 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## данные

**Пример данных пансиона Лаптаун** — 400 квартир (обучение 300 · проверка 100). Это не реальные цены; значения созданы `tools/experiment.py` с seed 6.

| Столбец | Смысл | Объём |
|---|---|---|
| x1 | Площадь (м²) | 40 ~ 160 |
| x2 | Число комнат | 1 ~ 5 (растёт вместе с площадью) |
| x3 | Возраст (сколько лет зданию) | 0 ~ 40 |
| y | Цена (млн вон) | 24 ~ 512 |
| Дорогая квартира | Цена 300 и выше — 1 | 0.318 от целого |

Цена = 60 + 1,9·x1 + 12·x2 − 2,6·x3 + (если возраст меньше 10 лет, +70) + шум (стандартное отклонение 30). Из-за надбавки за новые дома граница не описывается одной прямой.

## Части (комикс 0 + 10 частей, 40 реплик: Хару 18 · АбаБот 13 · Дрозофила 9)

| # | Часть | Сцена |
|---|---|---|
| 0 | Ситуация в комиксе | Комикс из 4 кадров → в последнем кадре растут оси x1·x2·x3 |
| 1 | Вступление: три бирки, три оси | **3D** X1·X2·X3 → три оси → облако из 400 точек, сначала результат |
| 2 | Одна строка — одна точка | Таблица журнала + **3D** точка (121, 4, 11), цена — цветом |
| 3 | Верхнюю ось — ответу | **3D** на месте x2 поднимается ответ y, диаграмма площадь–число комнат |
| 4 | Ближайшая плоскость (линейная регрессия) | **3D** плоскость + палочки остатков, столбцы MSE |
| 5 | Да · нет (логистическая регрессия) | **3D** S-образный холм, пороговая плоскость 0,5 → 0,3 → 0,7 |
| 6 | Разделение вопросами (решающее дерево) | **3D** две стены → 4 коробки → при продолжении до конца |
| 7 | Голосование леса (случайный лес) | **3D** слои трёх деревьев → высота голосования 100 деревьев, кривая по числу деревьев |
| 8 | Хронология (источники · история) | **3D** столбцовая хронология |
| 9 | Код и результаты | Таблица результатов, подсветка строк кода |
| 10 | Итоги и цена | **3D** возврат к облаку точек |

Финальный эффект: пиксельное конфетти, 6 карточек результатов, X1·X2·X3 по очереди подпрыгивают и прощаются.

## Папка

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

Пересборка: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Чтобы добавить рисунки комикса, положите `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9) и запустите `build_page.py` снова. Если рисунков нет, вместо них показывается обложка.

## Источник

- Идея оригинала: карточка 03–07/60 инфографики по классическому машинному обучению (наборы данных для обучения с учителем · линейная регрессия · логистическая регрессия · решающее дерево · случайный лес, обозначение MindFrame Labs). Оригинальные рисунки и цифры не использованы.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (метод наименьших квадратов)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- Рисунки: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm 3 chiều của trợ lý Haru · EP.07 — Không gian 3 chiều do X1 · X2 · X3 mở ra

> Vì tên thành viên mới là x1, x2, x3 nên ba trục hiện ra. Rải 400 căn nhà trọ vào không gian đó, cùng Ruồi giấm và AbaBot xem **năm cảnh học có giám sát** dưới dạng tọa độ 3D.

- Trang: `index.html` (GitHub Pages, một tệp)
- Nhân vật: trợ lý Haru · Nhà nghiên cứu Ruồi giấm (phụ trách hoài nghi) · AbaBot (phụ trách tin chắc), thành viên bí mật X1·X2·X3 (bóng đen) xuất hiện làm chủ ba trục
- Câu hỏi: **Từ các điểm có đáp án, có thể đoán giá và 'nhà đắt' của căn chưa từng thấy không?**

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản dịch.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự chuyển: lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Con số chính (trên 100 căn chưa thấy)

| Con số chính | Giá trị trên màn hình | Giá trị gốc của mã tái hiện |
|---|---|---|
| Mặt phẳng gần nhất (hồi quy tuyến tính) R² | **0.862** | 0.862 (MSE 1374.097, nền phẳng 10032.292) |
| Đồi chữ S (hồi quy logistic, ngưỡng 0.5) tỷ lệ đúng | **0.880** | 0.88 |
| Một cây (đến cùng) → rừng (100 cây) tỷ lệ đúng | **0.850 → 0.910** | 0.85 → 0.91 |

Các giá trị khác: mặt phẳng ŷ = 2.268·x1 − 4.151·x3 + 109.385 · MSE mặt phẳng ba đặc trưng 1360.107 · căn ví dụ (120 m², 12 năm) z 1.099 → 0.750 · số nhà gọi là đắt ở ngưỡng 0.3/0.5/0.7 là 40/32/25 căn (thực tế 30) · cây hai câu hỏi học 0.853 · chưa thấy 0.890 · cây đến cùng 51 hộp, sâu 12, học 0.997 · số cây 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## Dữ liệu

**Dữ liệu ví dụ nhà trọ Lab Town** 400 căn (học 300 · thi 100). Không phải giá thị trường thật mà là giá trị do `tools/experiment.py` tạo với seed 6.

| Cột | Ý nghĩa | Phạm vi |
|---|---|---|
| x1 | Diện tích (m²) | 40 ~ 160 |
| x2 | Số phòng | 1 ~ 5 (đi theo diện tích) |
| x3 | Năm xây (đã xây bao nhiêu năm) | 0 ~ 40 |
| y | Giá (triệu won) | 24 ~ 512 |
| Nhà đắt | Giá từ 300 trở lên là 1 | 0.318 tổng số |

Giá = 60 + 1.9·x1 + 12·x2 − 2.6·x3 + (dưới 10 năm thì +70) + nhiễu (độ lệch chuẩn 30). Do phí cao cấp của nhà mới, ranh giới không khớp hết bằng một đường thẳng.

## Phần (truyện tranh 0 + 10 phần, 40 lời thoại: Haru 18 · AbaBot 13 · Ruồi giấm 9)

| # | Phần | Cảnh |
|---|---|---|
| 0 | Tình huống qua truyện tranh | Truyện tranh 4 tranh → tranh cuối trục x1·x2·x3 mọc ra |
| 1 | Mở đầu: ba thẻ tên, ba trục | **3D** X1·X2·X3 → ba trục → đám mây 400 căn, kết quả trước |
| 2 | Một hàng là một điểm | Bảng sổ + **3D** điểm (121, 4, 11), giá bằng màu |
| 3 | Trục trên dành cho đáp án | **3D** giá y nhảy lên vị trí x2, biểu đồ phân tán diện tích–số phòng |
| 4 | Mặt phẳng gần nhất (hồi quy tuyến tính) | **3D** mặt phẳng + thanh phần dư, cột MSE |
| 5 | Có hay không bằng (hồi quy logistic) | **3D** đồi chữ S, bảng ngưỡng 0.5 → 0.3 → 0.7 |
| 6 | Chia bằng câu hỏi (cây quyết định) | **3D** hai bức tường → 4 hộp → phán đoán khi kéo đến cùng |
| 7 | Bỏ phiếu của rừng (rừng ngẫu nhiên) | **3D** ba tầng cây → cột bỏ phiếu 100 cây, đường số cây |
| 8 | Dòng thời gian (nguồn · lịch sử) | **3D** dòng thời gian dạng cột |
| 9 | Mã và kết quả | Bảng kết quả, đánh dấu dòng mã |
| 10 | Tổng kết và cái giá | **3D** quay về đám mây điểm |

Sự kiện kết thúc: giấy màu pixel, 6 thẻ kết quả, X1·X2·X3 lần lượt nhảy lên chào.

## Thư mục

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

Tạo lại: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Để thêm tranh truyện, đặt `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9) rồi chạy lại `build_page.py`. Nếu thiếu tranh, ảnh bìa sẽ hiện thay.

## Nguồn

- Ý tưởng gốc: thẻ infographic học máy cổ điển 03~07/60 (tập dữ liệu học có giám sát · hồi quy tuyến tính · hồi quy logistic · cây quyết định · rừng ngẫu nhiên, ghi công MindFrame Labs). Không dùng hình, số hay logo gốc.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (bình phương tối thiểu)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- Hình: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Трёхмерная лаборатория ассистента Хару · Эп. 07 — Трёхмерный мир, который открыли X1 · X2 · X3

> Имена новых членов семьи — x1, x2, x3, поэтому появились три оси. Размещаем 400 квартир пансиона в этом пространстве и вместе с Дрозофилой и АбаБотом смотрим **пять сцен обучения с учителем** в 3D-координатах.

- Страница: `index.html` (GitHub Pages, один файл)
- Участники: ассистент Хару · Дрозофила-исследователь (отвечает за сомнения) · АбаБот (отвечает за уверенность); новые члены семьи X1·X2·X3 (силуэты) появляются как хозяева трёх осей.
- Вопрос: **можно ли по точкам с ответами угадать значение квартиры, которую видим впервые, и то, дорогая ли она?**

## Язык

Этот сериал доступен на корейском языке (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню — список 🌐 языка, или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом входе на корейскую страницу, если язык браузера поддерживается, открывается версия на нём. Если вы пришли по адресу перевода, он откроется сразу.
- Добавьте в конец адреса, например, `?lang=en`, и страница откроется сразу на этом языке.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Ключевые числа (на 100 квартирах, которые видим впервые)

| Ключевые числа | Значение на экране | Исходное значение из воспроизводимого кода |
|---|---|---|
| Ближайшая плоскость (линейная регрессия) R² | **0.862** | 0.862 (MSE 1374.097, плоский пол 10032.292) |
| S-образный холм (логистическая регрессия, порог 0,5) доля угаданных | **0.880** | 0.88 |
| Одно дерево (до конца) → лес (100 деревьев) доля угаданных | **0.850 → 0.910** | 0.85 → 0.91 |

Прочие значения: плоскость ŷ = 2.268·x1 − 4.151·x3 + 109.385 · MSE плоскости по трём признакам 1360.107 · пример дома (120 м², 12 лет) z 1.099 → 0.750 · при пороге 0.3/0.5/0.7 дорогими названы 40/32/25 домов (на самом деле 30) · дерево по двум вопросам: обучение 0.853 · незнакомые дома 0.890 · дерево до конца: 51 коробка, глубина 12, обучение 0.997 · число деревьев 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## данные

**Пример данных пансиона Лаптаун** — 400 квартир (обучение 300 · проверка 100). Это не реальные цены; значения созданы `tools/experiment.py` с seed 6.

| Столбец | Смысл | Объём |
|---|---|---|
| x1 | Площадь (м²) | 40 ~ 160 |
| x2 | Число комнат | 1 ~ 5 (растёт вместе с площадью) |
| x3 | Возраст (сколько лет зданию) | 0 ~ 40 |
| y | Цена (млн вон) | 24 ~ 512 |
| Дорогая квартира | Цена 300 и выше — 1 | 0.318 от целого |

Цена = 60 + 1,9·x1 + 12·x2 − 2,6·x3 + (если возраст меньше 10 лет, +70) + шум (стандартное отклонение 30). Из-за надбавки за новые дома граница не описывается одной прямой.

## Части (комикс 0 + 10 частей, 40 реплик: Хару 18 · АбаБот 13 · Дрозофила 9)

| # | Часть | Сцена |
|---|---|---|
| 0 | Ситуация в комиксе | Комикс из 4 кадров → в последнем кадре растут оси x1·x2·x3 |
| 1 | Вступление: три бирки, три оси | **3D** X1·X2·X3 → три оси → облако из 400 точек, сначала результат |
| 2 | Одна строка — одна точка | Таблица журнала + **3D** точка (121, 4, 11), цена — цветом |
| 3 | Верхнюю ось — ответу | **3D** на месте x2 поднимается ответ y, диаграмма площадь–число комнат |
| 4 | Ближайшая плоскость (линейная регрессия) | **3D** плоскость + палочки остатков, столбцы MSE |
| 5 | Да · нет (логистическая регрессия) | **3D** S-образный холм, пороговая плоскость 0,5 → 0,3 → 0,7 |
| 6 | Разделение вопросами (решающее дерево) | **3D** две стены → 4 коробки → при продолжении до конца |
| 7 | Голосование леса (случайный лес) | **3D** слои трёх деревьев → высота голосования 100 деревьев, кривая по числу деревьев |
| 8 | Хронология (источники · история) | **3D** столбцовая хронология |
| 9 | Код и результаты | Таблица результатов, подсветка строк кода |
| 10 | Итоги и цена | **3D** возврат к облаку точек |

Финальный эффект: пиксельное конфетти, 6 карточек результатов, X1·X2·X3 по очереди подпрыгивают и прощаются.

## Папка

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

Пересборка: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Чтобы добавить рисунки комикса, положите `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9) и запустите `build_page.py` снова. Если рисунков нет, вместо них показывается обложка.

## Источник

- Идея оригинала: карточка 03–07/60 инфографики по классическому машинному обучению (наборы данных для обучения с учителем · линейная регрессия · логистическая регрессия · решающее дерево · случайный лес, обозначение MindFrame Labs). Оригинальные рисунки и цифры не использованы.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (метод наименьших квадратов)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- Рисунки: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

# Assistant Haru's 3D Lab · EP.07 — The 3D World Opened by X1 · X2 · X3

> The new members' names are x1, x2, x3, so three axes came to mind. We plot 400 boarding houses in that space and, together with the Fruit Fly Researcher and AbaBot, look at **five scenes of supervised learning** as 3D coordinates.

- Page: `index.html` (GitHub Pages, one file)
- Cast: Assistant Haru · Fruit Fly Researcher (doubt) · AbaBot (certainty); the unrevealed members X1·X2·X3 (silhouettes) appear as owners of the three axes
- Question: **With points that have answers attached, can we predict the value of an unseen house and whether it is 'expensive'?**

## Language

This series is available in the Korean original and six foreign-language editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered by the browser.
- Auto-switch: when you first visit the Korean page, if your browser language is supported, it switches to that language edition. If you open a translated address, it opens as is.
- Add `?lang=en` to the end of the address to open directly in that language.
- Language edition files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Key numbers (based on the 100 unseen houses)

| Key numbers | On-screen value | Original value from the reproduction code |
|---|---|---|
| Closest plane (linear regression) R² | **0.862** | 0.862 (MSE 1374.097, flat floor 10032.292) |
| S-curve hill (logistic regression, threshold 0.5) hit rate | **0.880** | 0.88 |
| One tree (to the end) → forest (100 trees) hit rate | **0.850 → 0.910** | 0.85 → 0.91 |

Other values: plane ŷ = 2.268·x1 − 4.151·x3 + 109.385 · three-feature plane MSE 1360.107 · example house (120 m², 12 years) z 1.099 → 0.750 · houses called expensive at thresholds 0.3/0.5/0.7: 40/32/25 (actual 30) · two-question tree training 0.853 · unseen houses 0.890 · to-the-end tree 51 boxes, depth 12, training 0.997 · number of trees 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## Data

**Rap Town boarding houses · example data** 400 houses (300 training · 100 test). These are not actual market prices; they are values generated by `tools/experiment.py` with seed 6.

| Column | Meaning | Scope |
|---|---|---|
| x1 | Area (m²) | 40 ~ 160 |
| x2 | Number of rooms | 1 to 5 (follows the area) |
| x3 | Age (years since built) | 0 ~ 40 |
| y | Price (million won) | 24 ~ 512 |
| Expensive house | 1 if price is 300 or more | 0.318 of all houses |

Price = 60 + 1.9·x1 + 12·x2 − 2.6·x3 + (70 if under 10 years) + noise (standard deviation 30). Because of the new-home premium, a single straight boundary does not fit everything.

## Parts (comic 0 + 10 items, 40 lines: Haru 18 · AbaBot 13 · Fruit Fly 9)

| # | Part | Scene |
|---|---|---|
| 0 | The situation in comics | Four comic panels → in the last panel, the x1·x2·x3 axes grow |
| 1 | Intro: three name tags, three axes | **3D** X1·X2·X3 → three axes → 400-house point cloud, results first |
| 2 | One row is one point | Ledger table + **3D** (121, 4, 11) point, price as color |
| 3 | Give the vertical axis to the answer | **3D** price y rises onto the x2 position, area–rooms scatter plot |
| 4 | Closest plane (linear regression) | **3D** plane + residual bars, MSE bars |
| 5 | Yes or no (logistic regression) | **3D** S-curve hill, threshold panel 0.5 → 0.3 → 0.7 |
| 6 | Splitting with questions (decision tree) | **3D** two walls → 4 boxes → verdict from asking to the end |
| 7 | Forest vote (random forest) | **3D** layers of three trees → 100-tree vote height, number-of-trees curve |
| 8 | Timeline (sources · history) | **3D** bar timeline |
| 9 | Code and results | Results table, code line highlighted |
| 10 | Summary and trade-offs | **3D** back to the point cloud |

Ending event: pixel confetti, six result cards, and X1·X2·X3 jump up in turn to greet.

## Folder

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

To rebuild: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

To add comic art, place `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9) and rerun `build_page.py`. Without the images, the cover is shown instead.

## Sources

- Original idea: Classical machine learning infographic cards 03–07/60 (supervised learning dataset · linear regression · logistic regression · decision tree · random forest, credited to MindFrame Labs). The original drawings and numbers were not used.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (least squares)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- Art: character pack [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 助手 Haru 的三维实验室 · EP.07 — X1 · X2 · X3 打开的三维世界

> 新成员的名字是 x1、x2、x3，所以浮现出了三条轴。把寄宿屋 400 间标在那个空间里，与果蝇、算盘宝一起，以 3D 坐标观看**监督学习的五个场景**。

- 页面：`index.html`（GitHub Pages，单文件）
- 出场：助手 Haru · 果蝇研究员（负责质疑）· 算盘宝（负责确信），未公开的成员 X1·X2·X3（剪影）作为三条轴的主人出场
- 问题：**用带答案的点，能猜中未见过房子的价格和“贵房”吗？**

## 语言

本系列可以用韩语原版和 6 种外语版阅读。

- 选择方法：可在页面最上方菜单的 🌐 语言选择框或右下角 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次访问韩语页面时，如果浏览器语言是受支持的语言，会自动切换到该语言版本。通过译文地址访问时则直接打开。
- 在地址末尾加上 `?lang=en` 之类即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 核心数字（未见过的 100 间为基准）

| 核心数字 | 画面值 | 复现代码原始值 |
|---|---|---|
| 最近的平面（线性回归）R² | **0.862** | 0.862（MSE 1374.097，平坦底面 10032.292） |
| S 形山丘（逻辑回归，阈值 0.5）猜中比例 | **0.880** | 0.88 |
| 一棵树（一直到底）→ 森林（100 棵）猜中比例 | **0.850 → 0.910** | 0.85 → 0.91 |

其他值：平面 ŷ = 2.268·x1 − 4.151·x3 + 109.385 · 三特征平面 MSE 1360.107 · 示例房 (120 m²，12 年) z 1.099 → 0.750 · 阈值 0.3/0.5/0.7 时判为贵房 40/32/25 间（实际 30 间） · 两个问题的树 学习 0.853 · 未见过的房子 0.890 · 一直到底的树 51 个方块，深度 12，学习 0.997 · 树的数量 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## 数据

**Labtown 寄宿屋 · 示例数据** 400 间（学习 300 · 测试 100）。并非实际行情，而是 `tools/experiment.py` 以种子 6 生成的值。

| 列 | 含义 | 范围 |
|---|---|---|
| x1 | 面积 (m²) | 40 ~ 160 |
| x2 | 房间数 | 1 ~ 5（跟随面积） |
| x3 | 房龄（建成多少年） | 0 ~ 40 |
| y | 价格（百万韩元） | 24 ~ 512 |
| 贵房 | 价格 300 以上记为 1 | 占全部的 0.318 |

价格 = 60 + 1.9·x1 + 12·x2 − 2.6·x3 +（10 年以内加 70）+ 噪声（标准差 30）。因为新房溢价，边界并不能用一条直线全部划分。

## 段落（第 0 号漫画 + 10 段，台词 40 句：Haru 18 · 算盘宝 13 · 果蝇 9）

| # | 段落 | 场景 |
|---|---|---|
| 0 | 漫画看情况 | 漫画 4 张 → 最后一张中 x1·x2·x3 轴生长 |
| 1 | 开场：三个名牌，三条轴 | **3D** X1·X2·X3 → 三条轴 → 400 间点云，先看结果 |
| 2 | 一行就是一个点 | 账本表 + **3D**（121, 4, 11）点，价格用颜色 |
| 3 | 把上方的轴交给答案 | **3D** x2 位置升起价格 y，面积–房间数散点图 |
| 4 | 最近的平面（线性回归） | **3D** 平面 + 残差竖线，MSE 柱状图 |
| 5 | 用是 / 否来判断（逻辑回归） | **3D** S 形山丘，阈值面 0.5 → 0.3 → 0.7 |
| 6 | 用提问来划分（决策树） | **3D** 两堵墙 → 4 个方块 → 一直延伸的判定 |
| 7 | 森林的投票（随机森林） | **3D** 三棵树的层 → 100 棵树投票高度，树数量曲线 |
| 8 | 年表（出处 · 历史） | **3D** 柱状年表 |
| 9 | 代码与结果 | 结果表，代码行高亮 |
| 10 | 总结与代价 | **3D** 回到点云 |

结尾彩蛋：像素彩纸，结果卡片 6 张，X1·X2·X3 依次跳起打招呼。

## 文件夹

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

重新生成：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

要放入漫画图片，请放置 `images/comic/c1_lockers.webp`、`c2_ledger.webp`、`c3_idea.webp`、`c4_axes.webp`（16:9）并重新运行 `build_page.py`。没有图片时会显示封面。

## 出处

- 原创构思：经典机器学习信息图卡片 03~07/60（监督学习数据集 · 线性回归 · 逻辑回归 · 决策树 · 随机森林，MindFrame Labs 标注）。未使用原图的图形、数字或标志。
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805（最小二乘）
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- 插图：角色包 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# 助手ハルの3次元実験室・EP.07 — X1・X2・X3が開いてくれた3次元

> 新しい家族の名前がx1・x2・x3なので、軸が3本浮かびました。下宿400室をその空間に打ち、アバボットとショウジョウバエ研究員と一緒に**教師あり学習の5つの場面**を3D座標で見ます。

- ページ：`index.html`（GitHub Pages、1ファイル）
- 進行：助手ハル・ショウジョウバエ研究員（疑い役）・アバボット（確信役）。未公開の家族X1・X2・X3（シルエット）は3本の軸の持ち主として登場します。
- 問い：**正解の付いた点だけで、初めて見る家の値と「高い家」を当てられるだろうか？**

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方：画面最上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替：韓国語ページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版へ移動します。翻訳版のアドレスから入ればそのまま開きます。
- アドレスの末尾に `?lang=en` のように付ければ、その言語で直接開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 今すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 主要な数字（初めて見る100室基準）

| 主要な数字 | 画面の値 | 再現コードの元の値 |
|---|---|---|
| 最も近い平面（線形回帰）R² | **0.862** | 0.862（MSE 1374.097、平らな床 10032.292） |
| S字の丘（ロジスティック回帰、基準0.5）当たる割合 | **0.880** | 0.88 |
| 木1本（最後まで）→ 森（100本）当たる割合 | **0.850 → 0.910** | 0.85 → 0.91 |

その他の値：平面 ŷ = 2.268·x1 − 4.151·x3 + 109.385・3特徴の平面MSE 1360.107・例の家（120 m²、12年）z 1.099 → 0.750・基準0.3/0.5/0.7で高いと呼んだ家 40/32/25室（実際は30室）・質問2つの木 学習0.853・初めて見る家0.890・最後までの木 箱51個、深さ12、学習0.997・木の数1・3・10・30・100 → 0.850・0.870・0.890・0.900・0.910

## データ

**ラボタウン下宿・サンプルデータ** 400室（学習300・試験100）。実際の相場ではなく、`tools/experiment.py` がシード6で作った値です。

| 列 | 意味 | 範囲 |
|---|---|---|
| x1 | 面積 (m²) | 40 ~ 160 |
| x2 | 部屋数 | 1〜5（面積に沿って増える） |
| x3 | 築年数（建ててから何年か） | 0 ~ 40 |
| y | 価格（百万ウォン） | 24 ~ 512 |
| 高い家 | 価格300以上なら1 | 全体の0.318 |

価格 = 60 + 1.9·x1 + 12·x2 − 2.6·x3 +（築10年未満なら70）+ ノイズ（標準偏差30）。新築のプレミアムがあるので、境界が1本の直線ですべて当たるわけではありません。

## パート（0番の漫画 + 10個、せりふ40：ハル18・アバボット13・ショウジョウバエ9）

| # | パート | 場面 |
|---|---|---|
| 0 | 漫画で見る状況 | 漫画4枚 → 最後の1枚でx1・x2・x3の軸が伸びる |
| 1 | 導入：名札3つ、軸3本 | **3D** X1・X2・X3 → 軸3本 → 400室の点の雲、結果を先に |
| 2 | 1行は1点 | 帳簿の表 + **3D** (121, 4, 11) の点、価格は色 |
| 3 | 上の軸を正解へ | **3D** x2の位置に価格yが上がる、面積と部屋数の散布図 |
| 4 | 最も近い平面（線形回帰） | **3D** 平面 + 残差の棒、MSEの棒 |
| 5 | はい・いいえで（ロジスティック回帰） | **3D** S字の丘、基準の板 0.5 → 0.3 → 0.7 |
| 6 | 質問で分ける（決定木） | **3D** 壁2枚 → 箱4個 → 最後まで増やした判定 |
| 7 | 森の投票（ランダムフォレスト） | **3D** 木3本の層 → 100本の投票の高さ、木の数の曲線 |
| 8 | 年表（出典・歴史） | **3D** 棒の年表 |
| 9 | コードと結果 | 結果の表、コード行を強調 |
| 10 | まとめと代償 | **3D** 点の雲に戻る |

エンディング：ドット絵の紙吹雪、結果カード6枚、X1・X2・X3が順番に跳ねて挨拶。

## フォルダ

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

作り直し：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

漫画の絵を入れるには `images/comic/c1_lockers.webp`、`c2_ledger.webp`、`c3_idea.webp`、`c4_axes.webp`（16:9）を置いて `build_page.py` を再実行します。絵がない場合は表紙が代わりに出ます。

## 出典

- 原案：古典機械学習インフォグラフィックカード03〜07/60（教師ありデータセット・線形回帰・ロジスティック回帰・決定木・ランダムフォレスト、MindFrame Labs表記）。原図の絵・数字・ロゴは使っていません。
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805（最小二乗法）
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- 絵：キャラクターパック [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Yordamchi Haru 3D laboratoriyasi · EP.07 — X1 · X2 · X3 ochgan 3D

> Yangi oila aʼzolari nomi x1, x2, x3 boʻlgani uchun uchta oʻq tasavvur qilindi. 400 ta uyni shu fazoga joylab, Meva pashshasi va AbaBot bilan **nazoratli oʻrganishning besh sahnasini** 3D koordinatalarda koʻramiz.

- Sahifa: `index.html` (GitHub Pages, bitta fayl)
- Ishtirokchilar: yordamchi Haru · Meva pashshasi tadqiqotchisi (shubha boʻyicha) · AbaBot (ishonch boʻyicha), noma'lum oila aʼzolari X1·X2·X3 (silueti) uch oʻqning egasi sifatida chiqadi
- Savol: **javobi yozilgan nuqtalar bilan koʻrinmagan uyning narxini va «qimmat uy»ni topish mumkinmi?**

## Til

Bu seriya koreys asl nusxasi va 6 ta chet el tilidagi nashrda koʻrish mumkin.

- Tanlash: sahifa yuqoridagi menyudagi 🌐 til tanlovchi yoki pastki oʻng burchakdagi 🌐 bannerdan tanlanadi. Tanlangan til brauzerda saqlanadi.
- Avtomatik oʻtish: koreys sahifasiga birinchi marta kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa oʻsha tildagi nashrga oʻtiladi. Tarjima manzili bilan kirilsa, oʻsha joyda ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, oʻsha tilda darhol ochiladi.
- Tilli nashr fayllari `nom.tilkodi.html` koʻrinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy raqamlar (koʻrinmagan 100 uy boʻyicha)

| Asosiy raqamlar | Ekrandagi qiymat | Takrorlash kodidagi asl qiymat |
|---|---|---|
| Eng yaqin tekislik (chiziqli regressiya) R² | **0.862** | 0.862 (MSE 1374.097, tekis tag 10032.292) |
| S-tepalik (logistik regressiya, chegara 0.5) toʻgʻri ulushi | **0.880** | 0.88 |
| Bitta daraxt (oxirigacha) → oʻrmon (100 daraxt) toʻgʻri ulushi | **0.850 → 0.910** | 0.85 → 0.91 |

Boshqa qiymatlar: tekislik ŷ = 2.268·x1 − 4.151·x3 + 109.385 · uch xususiyatli tekislik MSE 1360.107 · namunaviy uy (120 m², 12 yil) z 1.099 → 0.750 · chegara 0.3/0.5/0.7 da qimmat deb atalgan uylar 40/32/25 (haqiqiy 30) · ikki savollik daraxt oʻquvda 0.853 · koʻrinmagan uyda 0.890 · oxirigacha daraxt 51 quti, chuqurlik 12, oʻquv 0.997 · daraxt soni 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## Maʼlumot

**Ranglar uyi qoʻnoqxonasi · namunaviy maʼlumot** 400 uy (oʻquv 300 · sinov 100). Haqiqiy narx emas, `tools/experiment.py` urugʻ 6 bilan yaratgan qiymatlar.

| Ustun | Maʼnosi | Qamrov |
|---|---|---|
| x1 | Maydon (m²) | 40 ~ 160 |
| x2 | Xonalar soni | 1 ~ 5 (maydonga ergashadi) |
| x3 | Yosh (necha yil boʻldi) | 0 ~ 40 |
| y | Narx (million won) | 24 ~ 512 |
| Qimmat uy | Narx 300 yoki undan yuqori boʻlsa 1 | Jami ulushi 0.318 |

Narx = 60 + 1.9·x1 + 12·x2 − 2.6·x3 + (10 yildan kam boʻlsa 70) + shovqin (ogʻish 30). Yangi uy ustamasi tufayli chegara bitta toʻgʻri chiziq bilan hammasini toʻgʻri ajratmaydi.

## Qismlar (0-komiks + 10 ta, 40 replika: Haru 18 · AbaBot 13 · Meva pashshasi 9)

| # | Qism | Sahna |
|---|---|---|
| 0 | Komikslarda vaziyat | 4 komiks → oxirgi kadrda x1·x2·x3 oʻqlari oʻsadi |
| 1 | Kirish: belgi uchta, oʻq uchta | **3D** X1·X2·X3 → oʻqlar uchta → 400 nuqta bulutı, avval natija |
| 2 | Bir qator — bir nuqta | Daftar jadvali + **3D** (121, 4, 11) nuqta, narx rangda |
| 3 | Yuqori oʻqni javobga bering | **3D** x2 oʻrniga narx y koʻtariladi, maydon–xonalar soni tarqalish grafigi |
| 4 | Eng yaqin tekislik (chiziqli regressiya) | **3D** tekislik + qoldiq chiziqlari, MSE ustunlari |
| 5 | Ha · yoʻq bilan (logistik regressiya) | **3D** S-tepalik, chegara taxtasi 0.5 → 0.3 → 0.7 |
| 6 | Savollar bilan ajratish (qaror daraxti) | **3D** ikki devor → 4 ta quti → oxirigacha choʻzilgan hukm |
| 7 | Oʻrmon ovozi (tasodifiy oʻrmon) | **3D** uchta daraxt qavati → 100 daraxt ovozi balandligi, daraxt soni egri chizigʻi |
| 8 | Tarix (manbalar · tarix) | **3D** ustunli tarix chizigʻi |
| 9 | Kod va natija | Natijalar jadvali, kod qatori ajratib koʻrsatiladi |
| 10 | Xulosa va narx | **3D** nuqtalar buluti qaytadi |

Yakuniy hodisa: piksel qogʻoz parchalari, 6 ta natija kartasi, X1·X2·X3 navbat bilan sakrab chiqib salom beradi.

## Papka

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

Qayta yaratish: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Komiks rasmlarini qoʻshish uchun `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9) ni joylang va `build_page.py` ni qayta ishga tushiring. Rasm boʻlmasa muqova koʻrinadi.

## Manba

- Asl gʻoya: klassik mashinaviy oʻrganish infografika kartalari 03~07/60 (nazoratli oʻrganish maʼlumotlari · chiziqli regressiya · logistik regressiya · qaror daraxti · tasodifiy oʻrmon, MindFrame Labs belgisi bilan). Asl rasm, raqam va logotiplar ishlatilmagan.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (eng kichik kvadratlar)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- Rasmlar: personaj toʻplami [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# Трёхмерная лаборатория ассистента Хару · Эп. 07 — Трёхмерный мир, который открыли X1 · X2 · X3

> Имена новых членов семьи — x1, x2, x3, поэтому появились три оси. Размещаем 400 квартир пансиона в этом пространстве и вместе с Дрозофилой и АбаБотом смотрим **пять сцен обучения с учителем** в 3D-координатах.

- Страница: `index.html` (GitHub Pages, один файл)
- Участники: ассистент Хару · Дрозофила-исследователь (отвечает за сомнения) · АбаБот (отвечает за уверенность); новые члены семьи X1·X2·X3 (силуэты) появляются как хозяева трёх осей.
- Вопрос: **можно ли по точкам с ответами угадать значение квартиры, которую видим впервые, и то, дорогая ли она?**

## Язык

Этот сериал доступен на корейском языке (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню — список 🌐 языка, или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом входе на корейскую страницу, если язык браузера поддерживается, открывается версия на нём. Если вы пришли по адресу перевода, он откроется сразу.
- Добавьте в конец адреса, например, `?lang=en`, и страница откроется сразу на этом языке.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Ключевые числа (на 100 квартирах, которые видим впервые)

| Ключевые числа | Значение на экране | Исходное значение из воспроизводимого кода |
|---|---|---|
| Ближайшая плоскость (линейная регрессия) R² | **0.862** | 0.862 (MSE 1374.097, плоский пол 10032.292) |
| S-образный холм (логистическая регрессия, порог 0,5) доля угаданных | **0.880** | 0.88 |
| Одно дерево (до конца) → лес (100 деревьев) доля угаданных | **0.850 → 0.910** | 0.85 → 0.91 |

Прочие значения: плоскость ŷ = 2.268·x1 − 4.151·x3 + 109.385 · MSE плоскости по трём признакам 1360.107 · пример дома (120 м², 12 лет) z 1.099 → 0.750 · при пороге 0.3/0.5/0.7 дорогими названы 40/32/25 домов (на самом деле 30) · дерево по двум вопросам: обучение 0.853 · незнакомые дома 0.890 · дерево до конца: 51 коробка, глубина 12, обучение 0.997 · число деревьев 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## данные

**Пример данных пансиона Лаптаун** — 400 квартир (обучение 300 · проверка 100). Это не реальные цены; значения созданы `tools/experiment.py` с seed 6.

| Столбец | Смысл | Объём |
|---|---|---|
| x1 | Площадь (м²) | 40 ~ 160 |
| x2 | Число комнат | 1 ~ 5 (растёт вместе с площадью) |
| x3 | Возраст (сколько лет зданию) | 0 ~ 40 |
| y | Цена (млн вон) | 24 ~ 512 |
| Дорогая квартира | Цена 300 и выше — 1 | 0.318 от целого |

Цена = 60 + 1,9·x1 + 12·x2 − 2,6·x3 + (если возраст меньше 10 лет, +70) + шум (стандартное отклонение 30). Из-за надбавки за новые дома граница не описывается одной прямой.

## Части (комикс 0 + 10 частей, 40 реплик: Хару 18 · АбаБот 13 · Дрозофила 9)

| # | Часть | Сцена |
|---|---|---|
| 0 | Ситуация в комиксе | Комикс из 4 кадров → в последнем кадре растут оси x1·x2·x3 |
| 1 | Вступление: три бирки, три оси | **3D** X1·X2·X3 → три оси → облако из 400 точек, сначала результат |
| 2 | Одна строка — одна точка | Таблица журнала + **3D** точка (121, 4, 11), цена — цветом |
| 3 | Верхнюю ось — ответу | **3D** на месте x2 поднимается ответ y, диаграмма площадь–число комнат |
| 4 | Ближайшая плоскость (линейная регрессия) | **3D** плоскость + палочки остатков, столбцы MSE |
| 5 | Да · нет (логистическая регрессия) | **3D** S-образный холм, пороговая плоскость 0,5 → 0,3 → 0,7 |
| 6 | Разделение вопросами (решающее дерево) | **3D** две стены → 4 коробки → при продолжении до конца |
| 7 | Голосование леса (случайный лес) | **3D** слои трёх деревьев → высота голосования 100 деревьев, кривая по числу деревьев |
| 8 | Хронология (источники · история) | **3D** столбцовая хронология |
| 9 | Код и результаты | Таблица результатов, подсветка строк кода |
| 10 | Итоги и цена | **3D** возврат к облаку точек |

Финальный эффект: пиксельное конфетти, 6 карточек результатов, X1·X2·X3 по очереди подпрыгивают и прощаются.

## Папка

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

Пересборка: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Чтобы добавить рисунки комикса, положите `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9) и запустите `build_page.py` снова. Если рисунков нет, вместо них показывается обложка.

## Источник

- Идея оригинала: карточка 03–07/60 инфографики по классическому машинному обучению (наборы данных для обучения с учителем · линейная регрессия · логистическая регрессия · решающее дерево · случайный лес, обозначение MindFrame Labs). Оригинальные рисунки и цифры не использованы.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (метод наименьших квадратов)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- Рисунки: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm 3 chiều của trợ lý Haru · EP.07 — Không gian 3 chiều do X1 · X2 · X3 mở ra

> Vì tên thành viên mới là x1, x2, x3 nên ba trục hiện ra. Rải 400 căn nhà trọ vào không gian đó, cùng Ruồi giấm và AbaBot xem **năm cảnh học có giám sát** dưới dạng tọa độ 3D.

- Trang: `index.html` (GitHub Pages, một tệp)
- Nhân vật: trợ lý Haru · Nhà nghiên cứu Ruồi giấm (phụ trách hoài nghi) · AbaBot (phụ trách tin chắc), thành viên bí mật X1·X2·X3 (bóng đen) xuất hiện làm chủ ba trục
- Câu hỏi: **Từ các điểm có đáp án, có thể đoán giá và 'nhà đắt' của căn chưa từng thấy không?**

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản dịch.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự chuyển: lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Con số chính (trên 100 căn chưa thấy)

| Con số chính | Giá trị trên màn hình | Giá trị gốc của mã tái hiện |
|---|---|---|
| Mặt phẳng gần nhất (hồi quy tuyến tính) R² | **0.862** | 0.862 (MSE 1374.097, nền phẳng 10032.292) |
| Đồi chữ S (hồi quy logistic, ngưỡng 0.5) tỷ lệ đúng | **0.880** | 0.88 |
| Một cây (đến cùng) → rừng (100 cây) tỷ lệ đúng | **0.850 → 0.910** | 0.85 → 0.91 |

Các giá trị khác: mặt phẳng ŷ = 2.268·x1 − 4.151·x3 + 109.385 · MSE mặt phẳng ba đặc trưng 1360.107 · căn ví dụ (120 m², 12 năm) z 1.099 → 0.750 · số nhà gọi là đắt ở ngưỡng 0.3/0.5/0.7 là 40/32/25 căn (thực tế 30) · cây hai câu hỏi học 0.853 · chưa thấy 0.890 · cây đến cùng 51 hộp, sâu 12, học 0.997 · số cây 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## Dữ liệu

**Dữ liệu ví dụ nhà trọ Lab Town** 400 căn (học 300 · thi 100). Không phải giá thị trường thật mà là giá trị do `tools/experiment.py` tạo với seed 6.

| Cột | Ý nghĩa | Phạm vi |
|---|---|---|
| x1 | Diện tích (m²) | 40 ~ 160 |
| x2 | Số phòng | 1 ~ 5 (đi theo diện tích) |
| x3 | Năm xây (đã xây bao nhiêu năm) | 0 ~ 40 |
| y | Giá (triệu won) | 24 ~ 512 |
| Nhà đắt | Giá từ 300 trở lên là 1 | 0.318 tổng số |

Giá = 60 + 1.9·x1 + 12·x2 − 2.6·x3 + (dưới 10 năm thì +70) + nhiễu (độ lệch chuẩn 30). Do phí cao cấp của nhà mới, ranh giới không khớp hết bằng một đường thẳng.

## Phần (truyện tranh 0 + 10 phần, 40 lời thoại: Haru 18 · AbaBot 13 · Ruồi giấm 9)

| # | Phần | Cảnh |
|---|---|---|
| 0 | Tình huống qua truyện tranh | Truyện tranh 4 tranh → tranh cuối trục x1·x2·x3 mọc ra |
| 1 | Mở đầu: ba thẻ tên, ba trục | **3D** X1·X2·X3 → ba trục → đám mây 400 căn, kết quả trước |
| 2 | Một hàng là một điểm | Bảng sổ + **3D** điểm (121, 4, 11), giá bằng màu |
| 3 | Trục trên dành cho đáp án | **3D** giá y nhảy lên vị trí x2, biểu đồ phân tán diện tích–số phòng |
| 4 | Mặt phẳng gần nhất (hồi quy tuyến tính) | **3D** mặt phẳng + thanh phần dư, cột MSE |
| 5 | Có hay không bằng (hồi quy logistic) | **3D** đồi chữ S, bảng ngưỡng 0.5 → 0.3 → 0.7 |
| 6 | Chia bằng câu hỏi (cây quyết định) | **3D** hai bức tường → 4 hộp → phán đoán khi kéo đến cùng |
| 7 | Bỏ phiếu của rừng (rừng ngẫu nhiên) | **3D** ba tầng cây → cột bỏ phiếu 100 cây, đường số cây |
| 8 | Dòng thời gian (nguồn · lịch sử) | **3D** dòng thời gian dạng cột |
| 9 | Mã và kết quả | Bảng kết quả, đánh dấu dòng mã |
| 10 | Tổng kết và cái giá | **3D** quay về đám mây điểm |

Sự kiện kết thúc: giấy màu pixel, 6 thẻ kết quả, X1·X2·X3 lần lượt nhảy lên chào.

## Thư mục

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

Tạo lại: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Để thêm tranh truyện, đặt `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9) rồi chạy lại `build_page.py`. Nếu thiếu tranh, ảnh bìa sẽ hiện thay.

## Nguồn

- Ý tưởng gốc: thẻ infographic học máy cổ điển 03~07/60 (tập dữ liệu học có giám sát · hồi quy tuyến tính · hồi quy logistic · cây quyết định · rừng ngẫu nhiên, ghi công MindFrame Labs). Không dùng hình, số hay logo gốc.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (bình phương tối thiểu)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- Hình: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Phòng thí nghiệm 3 chiều của trợ lý Haru · EP.07 — Không gian 3 chiều do X1 · X2 · X3 mở ra

> Vì tên thành viên mới là x1, x2, x3 nên ba trục hiện ra. Rải 400 căn nhà trọ vào không gian đó, cùng Ruồi giấm và AbaBot xem **năm cảnh học có giám sát** dưới dạng tọa độ 3D.

- Trang: `index.html` (GitHub Pages, một tệp)
- Nhân vật: trợ lý Haru · Nhà nghiên cứu Ruồi giấm (phụ trách hoài nghi) · AbaBot (phụ trách tin chắc), thành viên bí mật X1·X2·X3 (bóng đen) xuất hiện làm chủ ba trục
- Câu hỏi: **Từ các điểm có đáp án, có thể đoán giá và 'nhà đắt' của căn chưa từng thấy không?**

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản dịch.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự chuyển: lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Con số chính (trên 100 căn chưa thấy)

| Con số chính | Giá trị trên màn hình | Giá trị gốc của mã tái hiện |
|---|---|---|
| Mặt phẳng gần nhất (hồi quy tuyến tính) R² | **0.862** | 0.862 (MSE 1374.097, nền phẳng 10032.292) |
| Đồi chữ S (hồi quy logistic, ngưỡng 0.5) tỷ lệ đúng | **0.880** | 0.88 |
| Một cây (đến cùng) → rừng (100 cây) tỷ lệ đúng | **0.850 → 0.910** | 0.85 → 0.91 |

Các giá trị khác: mặt phẳng ŷ = 2.268·x1 − 4.151·x3 + 109.385 · MSE mặt phẳng ba đặc trưng 1360.107 · căn ví dụ (120 m², 12 năm) z 1.099 → 0.750 · số nhà gọi là đắt ở ngưỡng 0.3/0.5/0.7 là 40/32/25 căn (thực tế 30) · cây hai câu hỏi học 0.853 · chưa thấy 0.890 · cây đến cùng 51 hộp, sâu 12, học 0.997 · số cây 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## Dữ liệu

**Dữ liệu ví dụ nhà trọ Lab Town** 400 căn (học 300 · thi 100). Không phải giá thị trường thật mà là giá trị do `tools/experiment.py` tạo với seed 6.

| Cột | Ý nghĩa | Phạm vi |
|---|---|---|
| x1 | Diện tích (m²) | 40 ~ 160 |
| x2 | Số phòng | 1 ~ 5 (đi theo diện tích) |
| x3 | Năm xây (đã xây bao nhiêu năm) | 0 ~ 40 |
| y | Giá (triệu won) | 24 ~ 512 |
| Nhà đắt | Giá từ 300 trở lên là 1 | 0.318 tổng số |

Giá = 60 + 1.9·x1 + 12·x2 − 2.6·x3 + (dưới 10 năm thì +70) + nhiễu (độ lệch chuẩn 30). Do phí cao cấp của nhà mới, ranh giới không khớp hết bằng một đường thẳng.

## Phần (truyện tranh 0 + 10 phần, 40 lời thoại: Haru 18 · AbaBot 13 · Ruồi giấm 9)

| # | Phần | Cảnh |
|---|---|---|
| 0 | Tình huống qua truyện tranh | Truyện tranh 4 tranh → tranh cuối trục x1·x2·x3 mọc ra |
| 1 | Mở đầu: ba thẻ tên, ba trục | **3D** X1·X2·X3 → ba trục → đám mây 400 căn, kết quả trước |
| 2 | Một hàng là một điểm | Bảng sổ + **3D** điểm (121, 4, 11), giá bằng màu |
| 3 | Trục trên dành cho đáp án | **3D** giá y nhảy lên vị trí x2, biểu đồ phân tán diện tích–số phòng |
| 4 | Mặt phẳng gần nhất (hồi quy tuyến tính) | **3D** mặt phẳng + thanh phần dư, cột MSE |
| 5 | Có hay không bằng (hồi quy logistic) | **3D** đồi chữ S, bảng ngưỡng 0.5 → 0.3 → 0.7 |
| 6 | Chia bằng câu hỏi (cây quyết định) | **3D** hai bức tường → 4 hộp → phán đoán khi kéo đến cùng |
| 7 | Bỏ phiếu của rừng (rừng ngẫu nhiên) | **3D** ba tầng cây → cột bỏ phiếu 100 cây, đường số cây |
| 8 | Dòng thời gian (nguồn · lịch sử) | **3D** dòng thời gian dạng cột |
| 9 | Mã và kết quả | Bảng kết quả, đánh dấu dòng mã |
| 10 | Tổng kết và cái giá | **3D** quay về đám mây điểm |

Sự kiện kết thúc: giấy màu pixel, 6 thẻ kết quả, X1·X2·X3 lần lượt nhảy lên chào.

## Thư mục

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

Tạo lại: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Để thêm tranh truyện, đặt `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9) rồi chạy lại `build_page.py`. Nếu thiếu tranh, ảnh bìa sẽ hiện thay.

## Nguồn

- Ý tưởng gốc: thẻ infographic học máy cổ điển 03~07/60 (tập dữ liệu học có giám sát · hồi quy tuyến tính · hồi quy logistic · cây quyết định · rừng ngẫu nhiên, ghi công MindFrame Labs). Không dùng hình, số hay logo gốc.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (bình phương tối thiểu)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- Hình: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

# Assistant Haru's 3D Lab · EP.07 — The 3D World Opened by X1 · X2 · X3

> The new members' names are x1, x2, x3, so three axes came to mind. We plot 400 boarding houses in that space and, together with the Fruit Fly Researcher and AbaBot, look at **five scenes of supervised learning** as 3D coordinates.

- Page: `index.html` (GitHub Pages, one file)
- Cast: Assistant Haru · Fruit Fly Researcher (doubt) · AbaBot (certainty); the unrevealed members X1·X2·X3 (silhouettes) appear as owners of the three axes
- Question: **With points that have answers attached, can we predict the value of an unseen house and whether it is 'expensive'?**

## Language

This series is available in the Korean original and six foreign-language editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered by the browser.
- Auto-switch: when you first visit the Korean page, if your browser language is supported, it switches to that language edition. If you open a translated address, it opens as is.
- Add `?lang=en` to the end of the address to open directly in that language.
- Language edition files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Key numbers (based on the 100 unseen houses)

| Key numbers | On-screen value | Original value from the reproduction code |
|---|---|---|
| Closest plane (linear regression) R² | **0.862** | 0.862 (MSE 1374.097, flat floor 10032.292) |
| S-curve hill (logistic regression, threshold 0.5) hit rate | **0.880** | 0.88 |
| One tree (to the end) → forest (100 trees) hit rate | **0.850 → 0.910** | 0.85 → 0.91 |

Other values: plane ŷ = 2.268·x1 − 4.151·x3 + 109.385 · three-feature plane MSE 1360.107 · example house (120 m², 12 years) z 1.099 → 0.750 · houses called expensive at thresholds 0.3/0.5/0.7: 40/32/25 (actual 30) · two-question tree training 0.853 · unseen houses 0.890 · to-the-end tree 51 boxes, depth 12, training 0.997 · number of trees 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## Data

**Rap Town boarding houses · example data** 400 houses (300 training · 100 test). These are not actual market prices; they are values generated by `tools/experiment.py` with seed 6.

| Column | Meaning | Scope |
|---|---|---|
| x1 | Area (m²) | 40 ~ 160 |
| x2 | Number of rooms | 1 to 5 (follows the area) |
| x3 | Age (years since built) | 0 ~ 40 |
| y | Price (million won) | 24 ~ 512 |
| Expensive house | 1 if price is 300 or more | 0.318 of all houses |

Price = 60 + 1.9·x1 + 12·x2 − 2.6·x3 + (70 if under 10 years) + noise (standard deviation 30). Because of the new-home premium, a single straight boundary does not fit everything.

## Parts (comic 0 + 10 items, 40 lines: Haru 18 · AbaBot 13 · Fruit Fly 9)

| # | Part | Scene |
|---|---|---|
| 0 | The situation in comics | Four comic panels → in the last panel, the x1·x2·x3 axes grow |
| 1 | Intro: three name tags, three axes | **3D** X1·X2·X3 → three axes → 400-house point cloud, results first |
| 2 | One row is one point | Ledger table + **3D** (121, 4, 11) point, price as color |
| 3 | Give the vertical axis to the answer | **3D** price y rises onto the x2 position, area–rooms scatter plot |
| 4 | Closest plane (linear regression) | **3D** plane + residual bars, MSE bars |
| 5 | Yes or no (logistic regression) | **3D** S-curve hill, threshold panel 0.5 → 0.3 → 0.7 |
| 6 | Splitting with questions (decision tree) | **3D** two walls → 4 boxes → verdict from asking to the end |
| 7 | Forest vote (random forest) | **3D** layers of three trees → 100-tree vote height, number-of-trees curve |
| 8 | Timeline (sources · history) | **3D** bar timeline |
| 9 | Code and results | Results table, code line highlighted |
| 10 | Summary and trade-offs | **3D** back to the point cloud |

Ending event: pixel confetti, six result cards, and X1·X2·X3 jump up in turn to greet.

## Folder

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

To rebuild: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

To add comic art, place `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9) and rerun `build_page.py`. Without the images, the cover is shown instead.

## Sources

- Original idea: Classical machine learning infographic cards 03–07/60 (supervised learning dataset · linear regression · logistic regression · decision tree · random forest, credited to MindFrame Labs). The original drawings and numbers were not used.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (least squares)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- Art: character pack [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 助手 Haru 的三维实验室 · EP.07 — X1 · X2 · X3 打开的三维世界

> 新成员的名字是 x1、x2、x3，所以浮现出了三条轴。把寄宿屋 400 间标在那个空间里，与果蝇、算盘宝一起，以 3D 坐标观看**监督学习的五个场景**。

- 页面：`index.html`（GitHub Pages，单文件）
- 出场：助手 Haru · 果蝇研究员（负责质疑）· 算盘宝（负责确信），未公开的成员 X1·X2·X3（剪影）作为三条轴的主人出场
- 问题：**用带答案的点，能猜中未见过房子的价格和“贵房”吗？**

## 语言

本系列可以用韩语原版和 6 种外语版阅读。

- 选择方法：可在页面最上方菜单的 🌐 语言选择框或右下角 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次访问韩语页面时，如果浏览器语言是受支持的语言，会自动切换到该语言版本。通过译文地址访问时则直接打开。
- 在地址末尾加上 `?lang=en` 之类即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 核心数字（未见过的 100 间为基准）

| 核心数字 | 画面值 | 复现代码原始值 |
|---|---|---|
| 最近的平面（线性回归）R² | **0.862** | 0.862（MSE 1374.097，平坦底面 10032.292） |
| S 形山丘（逻辑回归，阈值 0.5）猜中比例 | **0.880** | 0.88 |
| 一棵树（一直到底）→ 森林（100 棵）猜中比例 | **0.850 → 0.910** | 0.85 → 0.91 |

其他值：平面 ŷ = 2.268·x1 − 4.151·x3 + 109.385 · 三特征平面 MSE 1360.107 · 示例房 (120 m²，12 年) z 1.099 → 0.750 · 阈值 0.3/0.5/0.7 时判为贵房 40/32/25 间（实际 30 间） · 两个问题的树 学习 0.853 · 未见过的房子 0.890 · 一直到底的树 51 个方块，深度 12，学习 0.997 · 树的数量 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## 数据

**Labtown 寄宿屋 · 示例数据** 400 间（学习 300 · 测试 100）。并非实际行情，而是 `tools/experiment.py` 以种子 6 生成的值。

| 列 | 含义 | 范围 |
|---|---|---|
| x1 | 面积 (m²) | 40 ~ 160 |
| x2 | 房间数 | 1 ~ 5（跟随面积） |
| x3 | 房龄（建成多少年） | 0 ~ 40 |
| y | 价格（百万韩元） | 24 ~ 512 |
| 贵房 | 价格 300 以上记为 1 | 占全部的 0.318 |

价格 = 60 + 1.9·x1 + 12·x2 − 2.6·x3 +（10 年以内加 70）+ 噪声（标准差 30）。因为新房溢价，边界并不能用一条直线全部划分。

## 段落（第 0 号漫画 + 10 段，台词 40 句：Haru 18 · 算盘宝 13 · 果蝇 9）

| # | 段落 | 场景 |
|---|---|---|
| 0 | 漫画看情况 | 漫画 4 张 → 最后一张中 x1·x2·x3 轴生长 |
| 1 | 开场：三个名牌，三条轴 | **3D** X1·X2·X3 → 三条轴 → 400 间点云，先看结果 |
| 2 | 一行就是一个点 | 账本表 + **3D**（121, 4, 11）点，价格用颜色 |
| 3 | 把上方的轴交给答案 | **3D** x2 位置升起价格 y，面积–房间数散点图 |
| 4 | 最近的平面（线性回归） | **3D** 平面 + 残差竖线，MSE 柱状图 |
| 5 | 用是 / 否来判断（逻辑回归） | **3D** S 形山丘，阈值面 0.5 → 0.3 → 0.7 |
| 6 | 用提问来划分（决策树） | **3D** 两堵墙 → 4 个方块 → 一直延伸的判定 |
| 7 | 森林的投票（随机森林） | **3D** 三棵树的层 → 100 棵树投票高度，树数量曲线 |
| 8 | 年表（出处 · 历史） | **3D** 柱状年表 |
| 9 | 代码与结果 | 结果表，代码行高亮 |
| 10 | 总结与代价 | **3D** 回到点云 |

结尾彩蛋：像素彩纸，结果卡片 6 张，X1·X2·X3 依次跳起打招呼。

## 文件夹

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

重新生成：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

要放入漫画图片，请放置 `images/comic/c1_lockers.webp`、`c2_ledger.webp`、`c3_idea.webp`、`c4_axes.webp`（16:9）并重新运行 `build_page.py`。没有图片时会显示封面。

## 出处

- 原创构思：经典机器学习信息图卡片 03~07/60（监督学习数据集 · 线性回归 · 逻辑回归 · 决策树 · 随机森林，MindFrame Labs 标注）。未使用原图的图形、数字或标志。
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805（最小二乘）
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- 插图：角色包 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# 助手ハルの3次元実験室・EP.07 — X1・X2・X3が開いてくれた3次元

> 新しい家族の名前がx1・x2・x3なので、軸が3本浮かびました。下宿400室をその空間に打ち、アバボットとショウジョウバエ研究員と一緒に**教師あり学習の5つの場面**を3D座標で見ます。

- ページ：`index.html`（GitHub Pages、1ファイル）
- 進行：助手ハル・ショウジョウバエ研究員（疑い役）・アバボット（確信役）。未公開の家族X1・X2・X3（シルエット）は3本の軸の持ち主として登場します。
- 問い：**正解の付いた点だけで、初めて見る家の値と「高い家」を当てられるだろうか？**

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方：画面最上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替：韓国語ページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版へ移動します。翻訳版のアドレスから入ればそのまま開きます。
- アドレスの末尾に `?lang=en` のように付ければ、その言語で直接開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 今すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [今すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 主要な数字（初めて見る100室基準）

| 主要な数字 | 画面の値 | 再現コードの元の値 |
|---|---|---|
| 最も近い平面（線形回帰）R² | **0.862** | 0.862（MSE 1374.097、平らな床 10032.292） |
| S字の丘（ロジスティック回帰、基準0.5）当たる割合 | **0.880** | 0.88 |
| 木1本（最後まで）→ 森（100本）当たる割合 | **0.850 → 0.910** | 0.85 → 0.91 |

その他の値：平面 ŷ = 2.268·x1 − 4.151·x3 + 109.385・3特徴の平面MSE 1360.107・例の家（120 m²、12年）z 1.099 → 0.750・基準0.3/0.5/0.7で高いと呼んだ家 40/32/25室（実際は30室）・質問2つの木 学習0.853・初めて見る家0.890・最後までの木 箱51個、深さ12、学習0.997・木の数1・3・10・30・100 → 0.850・0.870・0.890・0.900・0.910

## データ

**ラボタウン下宿・サンプルデータ** 400室（学習300・試験100）。実際の相場ではなく、`tools/experiment.py` がシード6で作った値です。

| 列 | 意味 | 範囲 |
|---|---|---|
| x1 | 面積 (m²) | 40 ~ 160 |
| x2 | 部屋数 | 1〜5（面積に沿って増える） |
| x3 | 築年数（建ててから何年か） | 0 ~ 40 |
| y | 価格（百万ウォン） | 24 ~ 512 |
| 高い家 | 価格300以上なら1 | 全体の0.318 |

価格 = 60 + 1.9·x1 + 12·x2 − 2.6·x3 +（築10年未満なら70）+ ノイズ（標準偏差30）。新築のプレミアムがあるので、境界が1本の直線ですべて当たるわけではありません。

## パート（0番の漫画 + 10個、せりふ40：ハル18・アバボット13・ショウジョウバエ9）

| # | パート | 場面 |
|---|---|---|
| 0 | 漫画で見る状況 | 漫画4枚 → 最後の1枚でx1・x2・x3の軸が伸びる |
| 1 | 導入：名札3つ、軸3本 | **3D** X1・X2・X3 → 軸3本 → 400室の点の雲、結果を先に |
| 2 | 1行は1点 | 帳簿の表 + **3D** (121, 4, 11) の点、価格は色 |
| 3 | 上の軸を正解へ | **3D** x2の位置に価格yが上がる、面積と部屋数の散布図 |
| 4 | 最も近い平面（線形回帰） | **3D** 平面 + 残差の棒、MSEの棒 |
| 5 | はい・いいえで（ロジスティック回帰） | **3D** S字の丘、基準の板 0.5 → 0.3 → 0.7 |
| 6 | 質問で分ける（決定木） | **3D** 壁2枚 → 箱4個 → 最後まで増やした判定 |
| 7 | 森の投票（ランダムフォレスト） | **3D** 木3本の層 → 100本の投票の高さ、木の数の曲線 |
| 8 | 年表（出典・歴史） | **3D** 棒の年表 |
| 9 | コードと結果 | 結果の表、コード行を強調 |
| 10 | まとめと代償 | **3D** 点の雲に戻る |

エンディング：ドット絵の紙吹雪、結果カード6枚、X1・X2・X3が順番に跳ねて挨拶。

## フォルダ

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

作り直し：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

漫画の絵を入れるには `images/comic/c1_lockers.webp`、`c2_ledger.webp`、`c3_idea.webp`、`c4_axes.webp`（16:9）を置いて `build_page.py` を再実行します。絵がない場合は表紙が代わりに出ます。

## 出典

- 原案：古典機械学習インフォグラフィックカード03〜07/60（教師ありデータセット・線形回帰・ロジスティック回帰・決定木・ランダムフォレスト、MindFrame Labs表記）。原図の絵・数字・ロゴは使っていません。
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805（最小二乗法）
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- 絵：キャラクターパック [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Yordamchi Haru 3D laboratoriyasi · EP.07 — X1 · X2 · X3 ochgan 3D

> Yangi oila aʼzolari nomi x1, x2, x3 boʻlgani uchun uchta oʻq tasavvur qilindi. 400 ta uyni shu fazoga joylab, Meva pashshasi va AbaBot bilan **nazoratli oʻrganishning besh sahnasini** 3D koordinatalarda koʻramiz.

- Sahifa: `index.html` (GitHub Pages, bitta fayl)
- Ishtirokchilar: yordamchi Haru · Meva pashshasi tadqiqotchisi (shubha boʻyicha) · AbaBot (ishonch boʻyicha), noma'lum oila aʼzolari X1·X2·X3 (silueti) uch oʻqning egasi sifatida chiqadi
- Savol: **javobi yozilgan nuqtalar bilan koʻrinmagan uyning narxini va «qimmat uy»ni topish mumkinmi?**

## Til

Bu seriya koreys asl nusxasi va 6 ta chet el tilidagi nashrda koʻrish mumkin.

- Tanlash: sahifa yuqoridagi menyudagi 🌐 til tanlovchi yoki pastki oʻng burchakdagi 🌐 bannerdan tanlanadi. Tanlangan til brauzerda saqlanadi.
- Avtomatik oʻtish: koreys sahifasiga birinchi marta kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa oʻsha tildagi nashrga oʻtiladi. Tarjima manzili bilan kirilsa, oʻsha joyda ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, oʻsha tilda darhol ochiladi.
- Tilli nashr fayllari `nom.tilkodi.html` koʻrinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy raqamlar (koʻrinmagan 100 uy boʻyicha)

| Asosiy raqamlar | Ekrandagi qiymat | Takrorlash kodidagi asl qiymat |
|---|---|---|
| Eng yaqin tekislik (chiziqli regressiya) R² | **0.862** | 0.862 (MSE 1374.097, tekis tag 10032.292) |
| S-tepalik (logistik regressiya, chegara 0.5) toʻgʻri ulushi | **0.880** | 0.88 |
| Bitta daraxt (oxirigacha) → oʻrmon (100 daraxt) toʻgʻri ulushi | **0.850 → 0.910** | 0.85 → 0.91 |

Boshqa qiymatlar: tekislik ŷ = 2.268·x1 − 4.151·x3 + 109.385 · uch xususiyatli tekislik MSE 1360.107 · namunaviy uy (120 m², 12 yil) z 1.099 → 0.750 · chegara 0.3/0.5/0.7 da qimmat deb atalgan uylar 40/32/25 (haqiqiy 30) · ikki savollik daraxt oʻquvda 0.853 · koʻrinmagan uyda 0.890 · oxirigacha daraxt 51 quti, chuqurlik 12, oʻquv 0.997 · daraxt soni 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## Maʼlumot

**Ranglar uyi qoʻnoqxonasi · namunaviy maʼlumot** 400 uy (oʻquv 300 · sinov 100). Haqiqiy narx emas, `tools/experiment.py` urugʻ 6 bilan yaratgan qiymatlar.

| Ustun | Maʼnosi | Qamrov |
|---|---|---|
| x1 | Maydon (m²) | 40 ~ 160 |
| x2 | Xonalar soni | 1 ~ 5 (maydonga ergashadi) |
| x3 | Yosh (necha yil boʻldi) | 0 ~ 40 |
| y | Narx (million won) | 24 ~ 512 |
| Qimmat uy | Narx 300 yoki undan yuqori boʻlsa 1 | Jami ulushi 0.318 |

Narx = 60 + 1.9·x1 + 12·x2 − 2.6·x3 + (10 yildan kam boʻlsa 70) + shovqin (ogʻish 30). Yangi uy ustamasi tufayli chegara bitta toʻgʻri chiziq bilan hammasini toʻgʻri ajratmaydi.

## Qismlar (0-komiks + 10 ta, 40 replika: Haru 18 · AbaBot 13 · Meva pashshasi 9)

| # | Qism | Sahna |
|---|---|---|
| 0 | Komikslarda vaziyat | 4 komiks → oxirgi kadrda x1·x2·x3 oʻqlari oʻsadi |
| 1 | Kirish: belgi uchta, oʻq uchta | **3D** X1·X2·X3 → oʻqlar uchta → 400 nuqta bulutı, avval natija |
| 2 | Bir qator — bir nuqta | Daftar jadvali + **3D** (121, 4, 11) nuqta, narx rangda |
| 3 | Yuqori oʻqni javobga bering | **3D** x2 oʻrniga narx y koʻtariladi, maydon–xonalar soni tarqalish grafigi |
| 4 | Eng yaqin tekislik (chiziqli regressiya) | **3D** tekislik + qoldiq chiziqlari, MSE ustunlari |
| 5 | Ha · yoʻq bilan (logistik regressiya) | **3D** S-tepalik, chegara taxtasi 0.5 → 0.3 → 0.7 |
| 6 | Savollar bilan ajratish (qaror daraxti) | **3D** ikki devor → 4 ta quti → oxirigacha choʻzilgan hukm |
| 7 | Oʻrmon ovozi (tasodifiy oʻrmon) | **3D** uchta daraxt qavati → 100 daraxt ovozi balandligi, daraxt soni egri chizigʻi |
| 8 | Tarix (manbalar · tarix) | **3D** ustunli tarix chizigʻi |
| 9 | Kod va natija | Natijalar jadvali, kod qatori ajratib koʻrsatiladi |
| 10 | Xulosa va narx | **3D** nuqtalar buluti qaytadi |

Yakuniy hodisa: piksel qogʻoz parchalari, 6 ta natija kartasi, X1·X2·X3 navbat bilan sakrab chiqib salom beradi.

## Papka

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

Qayta yaratish: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Komiks rasmlarini qoʻshish uchun `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9) ni joylang va `build_page.py` ni qayta ishga tushiring. Rasm boʻlmasa muqova koʻrinadi.

## Manba

- Asl gʻoya: klassik mashinaviy oʻrganish infografika kartalari 03~07/60 (nazoratli oʻrganish maʼlumotlari · chiziqli regressiya · logistik regressiya · qaror daraxti · tasodifiy oʻrmon, MindFrame Labs belgisi bilan). Asl rasm, raqam va logotiplar ishlatilmagan.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (eng kichik kvadratlar)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- Rasmlar: personaj toʻplami [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# Трёхмерная лаборатория ассистента Хару · Эп. 07 — Трёхмерный мир, который открыли X1 · X2 · X3

> Имена новых членов семьи — x1, x2, x3, поэтому появились три оси. Размещаем 400 квартир пансиона в этом пространстве и вместе с Дрозофилой и АбаБотом смотрим **пять сцен обучения с учителем** в 3D-координатах.

- Страница: `index.html` (GitHub Pages, один файл)
- Участники: ассистент Хару · Дрозофила-исследователь (отвечает за сомнения) · АбаБот (отвечает за уверенность); новые члены семьи X1·X2·X3 (силуэты) появляются как хозяева трёх осей.
- Вопрос: **можно ли по точкам с ответами угадать значение квартиры, которую видим впервые, и то, дорогая ли она?**

## Язык

Этот сериал доступен на корейском языке (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню — список 🌐 языка, или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом входе на корейскую страницу, если язык браузера поддерживается, открывается версия на нём. Если вы пришли по адресу перевода, он откроется сразу.
- Добавьте в конец адреса, например, `?lang=en`, и страница откроется сразу на этом языке.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Ключевые числа (на 100 квартирах, которые видим впервые)

| Ключевые числа | Значение на экране | Исходное значение из воспроизводимого кода |
|---|---|---|
| Ближайшая плоскость (линейная регрессия) R² | **0.862** | 0.862 (MSE 1374.097, плоский пол 10032.292) |
| S-образный холм (логистическая регрессия, порог 0,5) доля угаданных | **0.880** | 0.88 |
| Одно дерево (до конца) → лес (100 деревьев) доля угаданных | **0.850 → 0.910** | 0.85 → 0.91 |

Прочие значения: плоскость ŷ = 2.268·x1 − 4.151·x3 + 109.385 · MSE плоскости по трём признакам 1360.107 · пример дома (120 м², 12 лет) z 1.099 → 0.750 · при пороге 0.3/0.5/0.7 дорогими названы 40/32/25 домов (на самом деле 30) · дерево по двум вопросам: обучение 0.853 · незнакомые дома 0.890 · дерево до конца: 51 коробка, глубина 12, обучение 0.997 · число деревьев 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## данные

**Пример данных пансиона Лаптаун** — 400 квартир (обучение 300 · проверка 100). Это не реальные цены; значения созданы `tools/experiment.py` с seed 6.

| Столбец | Смысл | Объём |
|---|---|---|
| x1 | Площадь (м²) | 40 ~ 160 |
| x2 | Число комнат | 1 ~ 5 (растёт вместе с площадью) |
| x3 | Возраст (сколько лет зданию) | 0 ~ 40 |
| y | Цена (млн вон) | 24 ~ 512 |
| Дорогая квартира | Цена 300 и выше — 1 | 0.318 от целого |

Цена = 60 + 1,9·x1 + 12·x2 − 2,6·x3 + (если возраст меньше 10 лет, +70) + шум (стандартное отклонение 30). Из-за надбавки за новые дома граница не описывается одной прямой.

## Части (комикс 0 + 10 частей, 40 реплик: Хару 18 · АбаБот 13 · Дрозофила 9)

| # | Часть | Сцена |
|---|---|---|
| 0 | Ситуация в комиксе | Комикс из 4 кадров → в последнем кадре растут оси x1·x2·x3 |
| 1 | Вступление: три бирки, три оси | **3D** X1·X2·X3 → три оси → облако из 400 точек, сначала результат |
| 2 | Одна строка — одна точка | Таблица журнала + **3D** точка (121, 4, 11), цена — цветом |
| 3 | Верхнюю ось — ответу | **3D** на месте x2 поднимается ответ y, диаграмма площадь–число комнат |
| 4 | Ближайшая плоскость (линейная регрессия) | **3D** плоскость + палочки остатков, столбцы MSE |
| 5 | Да · нет (логистическая регрессия) | **3D** S-образный холм, пороговая плоскость 0,5 → 0,3 → 0,7 |
| 6 | Разделение вопросами (решающее дерево) | **3D** две стены → 4 коробки → при продолжении до конца |
| 7 | Голосование леса (случайный лес) | **3D** слои трёх деревьев → высота голосования 100 деревьев, кривая по числу деревьев |
| 8 | Хронология (источники · история) | **3D** столбцовая хронология |
| 9 | Код и результаты | Таблица результатов, подсветка строк кода |
| 10 | Итоги и цена | **3D** возврат к облаку точек |

Финальный эффект: пиксельное конфетти, 6 карточек результатов, X1·X2·X3 по очереди подпрыгивают и прощаются.

## Папка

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

Пересборка: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Чтобы добавить рисунки комикса, положите `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9) и запустите `build_page.py` снова. Если рисунков нет, вместо них показывается обложка.

## Источник

- Идея оригинала: карточка 03–07/60 инфографики по классическому машинному обучению (наборы данных для обучения с учителем · линейная регрессия · логистическая регрессия · решающее дерево · случайный лес, обозначение MindFrame Labs). Оригинальные рисунки и цифры не использованы.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (метод наименьших квадратов)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- Рисунки: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm 3 chiều của trợ lý Haru · EP.07 — Không gian 3 chiều do X1 · X2 · X3 mở ra

> Vì tên thành viên mới là x1, x2, x3 nên ba trục hiện ra. Rải 400 căn nhà trọ vào không gian đó, cùng Ruồi giấm và AbaBot xem **năm cảnh học có giám sát** dưới dạng tọa độ 3D.

- Trang: `index.html` (GitHub Pages, một tệp)
- Nhân vật: trợ lý Haru · Nhà nghiên cứu Ruồi giấm (phụ trách hoài nghi) · AbaBot (phụ trách tin chắc), thành viên bí mật X1·X2·X3 (bóng đen) xuất hiện làm chủ ba trục
- Câu hỏi: **Từ các điểm có đáp án, có thể đoán giá và 'nhà đắt' của căn chưa từng thấy không?**

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản dịch.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự chuyển: lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Con số chính (trên 100 căn chưa thấy)

| Con số chính | Giá trị trên màn hình | Giá trị gốc của mã tái hiện |
|---|---|---|
| Mặt phẳng gần nhất (hồi quy tuyến tính) R² | **0.862** | 0.862 (MSE 1374.097, nền phẳng 10032.292) |
| Đồi chữ S (hồi quy logistic, ngưỡng 0.5) tỷ lệ đúng | **0.880** | 0.88 |
| Một cây (đến cùng) → rừng (100 cây) tỷ lệ đúng | **0.850 → 0.910** | 0.85 → 0.91 |

Các giá trị khác: mặt phẳng ŷ = 2.268·x1 − 4.151·x3 + 109.385 · MSE mặt phẳng ba đặc trưng 1360.107 · căn ví dụ (120 m², 12 năm) z 1.099 → 0.750 · số nhà gọi là đắt ở ngưỡng 0.3/0.5/0.7 là 40/32/25 căn (thực tế 30) · cây hai câu hỏi học 0.853 · chưa thấy 0.890 · cây đến cùng 51 hộp, sâu 12, học 0.997 · số cây 1·3·10·30·100 → 0.850·0.870·0.890·0.900·0.910

## Dữ liệu

**Dữ liệu ví dụ nhà trọ Lab Town** 400 căn (học 300 · thi 100). Không phải giá thị trường thật mà là giá trị do `tools/experiment.py` tạo với seed 6.

| Cột | Ý nghĩa | Phạm vi |
|---|---|---|
| x1 | Diện tích (m²) | 40 ~ 160 |
| x2 | Số phòng | 1 ~ 5 (đi theo diện tích) |
| x3 | Năm xây (đã xây bao nhiêu năm) | 0 ~ 40 |
| y | Giá (triệu won) | 24 ~ 512 |
| Nhà đắt | Giá từ 300 trở lên là 1 | 0.318 tổng số |

Giá = 60 + 1.9·x1 + 12·x2 − 2.6·x3 + (dưới 10 năm thì +70) + nhiễu (độ lệch chuẩn 30). Do phí cao cấp của nhà mới, ranh giới không khớp hết bằng một đường thẳng.

## Phần (truyện tranh 0 + 10 phần, 40 lời thoại: Haru 18 · AbaBot 13 · Ruồi giấm 9)

| # | Phần | Cảnh |
|---|---|---|
| 0 | Tình huống qua truyện tranh | Truyện tranh 4 tranh → tranh cuối trục x1·x2·x3 mọc ra |
| 1 | Mở đầu: ba thẻ tên, ba trục | **3D** X1·X2·X3 → ba trục → đám mây 400 căn, kết quả trước |
| 2 | Một hàng là một điểm | Bảng sổ + **3D** điểm (121, 4, 11), giá bằng màu |
| 3 | Trục trên dành cho đáp án | **3D** giá y nhảy lên vị trí x2, biểu đồ phân tán diện tích–số phòng |
| 4 | Mặt phẳng gần nhất (hồi quy tuyến tính) | **3D** mặt phẳng + thanh phần dư, cột MSE |
| 5 | Có hay không bằng (hồi quy logistic) | **3D** đồi chữ S, bảng ngưỡng 0.5 → 0.3 → 0.7 |
| 6 | Chia bằng câu hỏi (cây quyết định) | **3D** hai bức tường → 4 hộp → phán đoán khi kéo đến cùng |
| 7 | Bỏ phiếu của rừng (rừng ngẫu nhiên) | **3D** ba tầng cây → cột bỏ phiếu 100 cây, đường số cây |
| 8 | Dòng thời gian (nguồn · lịch sử) | **3D** dòng thời gian dạng cột |
| 9 | Mã và kết quả | Bảng kết quả, đánh dấu dòng mã |
| 10 | Tổng kết và cái giá | **3D** quay về đám mây điểm |

Sự kiện kết thúc: giấy màu pixel, 6 thẻ kết quả, X1·X2·X3 lần lượt nhảy lên chào.

## Thư mục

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

Tạo lại: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Để thêm tranh truyện, đặt `images/comic/c1_lockers.webp`, `c2_ledger.webp`, `c3_idea.webp`, `c4_axes.webp` (16:9) rồi chạy lại `build_page.py`. Nếu thiếu tranh, ảnh bìa sẽ hiện thay.

## Nguồn

- Ý tưởng gốc: thẻ infographic học máy cổ điển 03~07/60 (tập dữ liệu học có giám sát · hồi quy tuyến tính · hồi quy logistic · cây quyết định · rừng ngẫu nhiên, ghi công MindFrame Labs). Không dùng hình, số hay logo gốc.
- A.-M. Legendre, *Nouvelles méthodes pour la détermination des orbites des comètes*, 1805 (bình phương tối thiểu)
- D. R. Cox, "The Regression Analysis of Binary Sequences", *Journal of the Royal Statistical Society B*, 1958
- L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984
- L. Breiman, "Random Forests", *Machine Learning* 45, 2001
- Hình: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0
