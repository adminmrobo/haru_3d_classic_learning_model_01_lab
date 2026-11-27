"""EP.07 X1·X2·X3가 열어 준 3차원 — 지도학습 다섯 장면 재현 (시드 6)

랩타운 하숙집 400채 (학습 300 · 시험 100)(예시 데이터)
  x1 = 면적(m²), x2 = 방 수, x3 = 지은 지 몇 년(연식), y = 가격(백만 원)
  '비싼 집' = 가격 300 이상 (분류 문제)

실행 (저장소 맨 위 폴더에서):  python3 tools/experiment.py  → data/supervised_run.json
"""
import json
import numpy as np
from sklearn.linear_model import LinearRegression, LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier

SEED = 6
rng = np.random.default_rng(SEED)
N, N_TR = 400, 300

# ---------- 1. 데이터: 한 행 = 한 집 ----------
x1 = rng.uniform(40, 160, N).round(0)                       # 면적
x2 = np.clip(np.round(x1 / 32 + rng.normal(0, .6, N)), 1, 5)  # 방 수 (넓을수록 많음)
x3 = rng.uniform(0, 40, N).round(0)                         # 연식
new = (x3 < 10).astype(float)                               # 새집 웃돈 (곧은 평면으로는 못 맞춤)
price = 60 + 1.9 * x1 + 12 * x2 - 2.6 * x3 + 70 * new + rng.normal(0, 30, N)
price = price.round(0)
X = np.c_[x1, x2, x3]
y_cls = (price >= 300).astype(int)
tr, te = np.arange(N_TR), np.arange(N_TR, N)

r3 = lambda v: float(round(float(v), 3))

# ---------- 2. 선형회귀: 바닥 (x1, x3) + 위쪽 축 = 가격 ----------
F = X[:, [0, 2]]
lin = LinearRegression().fit(F[tr], price[tr])
res = price - lin.predict(F)
mse_tr = float(np.mean(res[tr] ** 2)); mse_te = float(np.mean(res[te] ** 2))
lin3 = LinearRegression().fit(X[tr], price[tr])
mse3_te = float(np.mean((price[te] - lin3.predict(X[te])) ** 2))
r2_te = 1 - mse_te / float(np.var(price[te]))
# 대충 그은 평면(기울기 0, 높이 = 평균)과 비교
mse_flat = float(np.mean((price[te] - price[tr].mean()) ** 2))

# ---------- 3. 로지스틱 회귀: 같은 바닥에서 '비싼 집인가?' ----------
mu, sd = F[tr].mean(0), F[tr].std(0)
Z = (F - mu) / sd                                            # 축 단위를 맞춤
logi = LogisticRegression(C=10).fit(Z[tr], y_cls[tr])
p = logi.predict_proba(Z)[:, 1]
acc_logi = {str(t): r3(np.mean((p[te] >= t) == y_cls[te])) for t in (0.3, 0.5, 0.7)}
called = {str(t): int(np.sum(p[te] >= t)) for t in (0.3, 0.5, 0.7)}          # 시험 100채 중 '비싸다'고 부른 집 수
# 예시 집 한 채
ex = np.array([[120, 12]]); zex = float(logi.decision_function((ex - mu) / sd)[0])

# ---------- 4. 결정나무: 질문 두 개 vs 끝까지 ----------
t2 = DecisionTreeClassifier(max_depth=2, random_state=SEED).fit(F[tr], y_cls[tr])
tf = DecisionTreeClassifier(random_state=SEED).fit(F[tr], y_cls[tr])
def boxes(tree):
    """나무가 바닥을 나눈 상자들: [x1 아래, x1 위, x3 아래, x3 위, 비싼 비율, 집 수]"""
    t = tree.tree_; out = []
    def walk(n, lo, hi):
        if t.children_left[n] == -1:
            v = t.value[n][0]; out.append([lo[0], hi[0], lo[1], hi[1], r3(v[1] / v.sum()), int(t.n_node_samples[n])]); return
        f, th = t.feature[n], float(t.threshold[n])
        h2 = hi.copy(); h2[f] = th; walk(t.children_left[n], lo.copy(), h2)
        l2 = lo.copy(); l2[f] = th; walk(t.children_right[n], l2, hi.copy())
    walk(0, [40.0, 0.0], [160.0, 40.0]); return out
def rules(tree):
    t = tree.tree_; names = ["x1", "x3"]
    return [[names[t.feature[n]], r3(t.threshold[n])] for n in range(t.node_count) if t.children_left[n] != -1][:3]
acc = lambda m, idx: r3(m.score(F[idx], y_cls[idx]))

# ---------- 5. 랜덤포레스트: 나무 100그루의 투표 ----------
rf = RandomForestClassifier(n_estimators=100, max_features=1, random_state=SEED).fit(F[tr], y_cls[tr])
# 숲에서 나무 세 그루를 꺼내 각자 그린 바닥 (부트스트랩마다 다름)
three = [boxes(rf.estimators_[i]) for i in range(3)]
three_acc = [r3(np.mean(rf.estimators_[i].predict(F[te]) == y_cls[te])) for i in range(3)]
# 나무 수에 따른 시험 정확도
grow = {}
for k in (1, 3, 10, 30, 100):
    votes = np.mean([rf.estimators_[i].predict_proba(F[te])[:, 1] for i in range(k)], 0)   # 숲과 같은 방식(비율 평균)
    grow[str(k)] = r3(np.mean((votes > .5) == y_cls[te]))
# 바닥 격자 위의 투표 비율 (25 × 21)
gx, gz = np.linspace(40, 160, 25), np.linspace(0, 40, 21)
G = np.array([[a, b] for b in gz for a in gx])
grid = {"x1": gx.tolist(), "x3": gz.tolist(),
        "forest": [r3(v) for v in rf.predict_proba(G)[:, 1]],
        "logi": [r3(v) for v in logi.predict_proba((G - mu) / sd)[:, 1]],
        "deep": [int(v) for v in tf.predict(G)]}

run = {
    "seed": SEED, "n": N, "n_train": N_TR, "n_test": N - N_TR,
    "rows": [[int(a), int(b), int(c), int(d), int(e), int(i < N_TR)] for i, (a, b, c, d, e) in enumerate(zip(x1, x2, x3, price, y_cls))],
    "linear": {"w1": r3(lin.coef_[0]), "w3": r3(lin.coef_[1]), "b": r3(lin.intercept_),
               "mse_train": r3(mse_tr), "mse_test": r3(mse_te), "rmse_test": r3(mse_te ** .5),
               "r2_test": r3(r2_te), "mse_flat": r3(mse_flat), "mse3_test": r3(mse3_te),
               "w_all": [r3(v) for v in lin3.coef_]},
    "logistic": {"mu": [r3(v) for v in mu], "sd": [r3(v) for v in sd], "w": [r3(v) for v in logi.coef_[0]],
                 "b": r3(logi.intercept_[0]), "acc_test": acc_logi, "called_test": called, "true_test": int(y_cls[te].sum()), "acc_train": r3(np.mean((p[tr] >= .5) == y_cls[tr])),
                 "example": {"x1": 120, "x3": 12, "z": r3(zex), "p": r3(1 / (1 + np.exp(-zex)))}},
    "tree": {"d2": {"boxes": boxes(t2), "rules": rules(t2), "train": acc(t2, tr), "test": acc(t2, te), "leaves": int(t2.get_n_leaves())},
             "deep": {"train": acc(tf, tr), "test": acc(tf, te), "leaves": int(tf.get_n_leaves()), "depth": int(tf.get_depth()),
                      "pred": [int(v) for v in tf.predict(F)]}},
    "forest": {"trees": 100, "train": r3(rf.score(F[tr], y_cls[tr])), "test": r3(rf.score(F[te], y_cls[te])),
               "three": three, "three_acc": three_acc, "grow": grow},
    "logi_test": acc_logi["0.5"],
    "grid": grid,
    "pos_rate": r3(y_cls.mean()),
}
json.dump(run, open("data/supervised_run.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
L, T, Fo = run["linear"], run["tree"], run["forest"]
print("linear", L)
print("logistic acc", acc_logi, "train", run["logistic"]["acc_train"], "example", run["logistic"]["example"])
print("tree d2", T["d2"]["rules"], T["d2"]["train"], T["d2"]["test"], "| deep", T["deep"])
print("forest", Fo["train"], Fo["test"], "three", three_acc, "grow", grow, "pos", run["pos_rate"])
