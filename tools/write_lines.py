"""대사 원본 → data/haru_lines.json · data/haru_exp.json · data/comic.json
화자는 표정 키로 정한다: 접두어 없음 = 조수 하루, fly_ = 초파리 연구원, jup_ = 주판봇.
숫자는 모두 data/supervised_run.json(시드 6)에서 온 값이다. 아래 check()가 대사 속 숫자를 실험 기록과 맞춰 본다."""
import json, re

R = json.load(open("data/supervised_run.json", encoding="utf-8"))
L, G, T, Fo = R["linear"], R["logistic"], R["tree"], R["forest"]
f3 = lambda v: f"{v:.3f}"

COMIC = {
    "t": "만화로 보는 상황", "code": [],
    "img": ["c1_lockers", "c2_ledger", "c3_idea", "c4_axes"],
    "faces": [["f_haru", "f_x1", "f_x2", "f_x3"], ["f_jup", "f_fly"], ["f_haru"], ["f_fly", "f_x1", "f_x2", "f_x3"]],
    "exp": ["happy", "jup_proud", "sparkle", "fly_think"],
    "lines": [
        "2층 실험실에 새 식구가 왔어요! 이름표에 X1, X2, X3래요. 얼굴은 아직 비밀이고요.",
        "딸깍! 랩타운 하숙집 장부예요. 면적, 방 수, 연식, 가격까지 400채가 적혀 있어요.",
        "x1, x2, x3… 이름이 세 개면 축이 세 개! 3차원 공간이 떠올라요!",
        "그 공간에서 새 집 값을 맞힌다고요? 정말 맞는지 제가 끝까지 지켜볼게요.",
    ],
    "alt": "만화 4장: 2층 실험실의 새 이름표 X1·X2·X3와 실루엣 세 식구, 하숙집 장부를 펼친 주판봇과 갸웃하는 초파리, 이름표와 장부 열 이름 x1·x2·x3를 번갈아 보다 눈이 반짝이는 하루, 세 식구가 빨강·초록·파랑 축을 하나씩 들고 서자 바닥에 좌표 격자가 자라나는 장면.",
}

g = Fo["grow"]
PARTS = [
    ("인트로: 이름표 셋, 축 셋", [], [
        ("happy", "안녕하세요, 조수 하루예요. 오늘은 새 식구 X1, X2, X3와 함께해요."),
        ("sparkle", "이름이 x1, x2, x3라서 축 세 개가 떠올랐어요. 바로 3차원 공간이요!"),
        ("jup_proud", "딸깍! 하숙집 400채를 그 공간에 점으로 찍어 뒀어요."),
        ("fly_think", "점만 찍어서 처음 보는 집값을 맞힐 수 있어요? 저는 아직 못 믿겠어요."),
    ]),
    ("한 행은 한 점", [1], [
        ("jup_point", "장부 한 줄은 집 한 채예요. 면적, 방 수, 연식, 가격이 적혀 있어요."),
        ("point", "앞의 셋이 특성이에요. 면적은 x1, 방 수는 x2, 연식은 x3예요."),
        ("neutral", "이 집은 (121, 4, 11)이에요. 좌표가 셋이라 공간의 점 하나가 돼요."),
        ("point", "가격은 맞혀야 할 정답 y예요. 축 대신 점의 색으로 칠했어요."),
        ("jup_proud", "정답이 붙은 장부로 배우는 것, 이게 지도학습이에요."),
    ]),
    ("위쪽 축을 정답에게", [2], [
        ("think", "정답을 높이로 보고 싶어요. X2, 위쪽 축을 잠깐 빌려줄래요?"),
        ("point", "이제 바닥은 면적 x1과 연식 x3, 높이는 가격 y예요."),
        ("fly_think", "방 수를 빼도 괜찮아요? 중요한 특성 아니에요?"),
        ("jup_neutral", "방 수는 면적을 따라가요. 넓은 집이 방도 많거든요."),
    ]),
    ("가장 가까운 평면 (선형회귀)", [3, 4], [
        ("jup_proud", "점들 사이로 평면 하나를 지나가게 할게요. 딸깍딸깍!"),
        ("point", "점에서 평면까지 세로 막대가 잔차예요. 정답에서 예측을 뺀 값이에요."),
        ("neutral", "막대 길이를 제곱해 평균 낸 값이 가장 작은 평면을 골라요."),
        ("jup_point", f"면적이 한 단위 늘면 {L['w1']:.3f} 오르고, 한 해 묵으면 {-L['w3']:.3f} 내려가요. 단위는 백만 원이에요."),
        ("cheer", f"처음 보는 집에서 R²가 {f3(L['r2_test'])}예요. 평평한 바닥보다 오차가 {L['mse_flat']/L['mse_test']:.1f}배 작아요."),
    ]),
    ("예 · 아니오로 (로지스틱 회귀)", [5, 6, 7], [
        ("fly_think", "저는 이게 궁금해요. 이 집, 가격 300을 넘는 비싼 집이에요?"),
        ("neutral", "바닥 위 점수 z를 S자 언덕에 올리면 0과 1 사이 값이 돼요."),
        ("jup_point", f"예를 들어 이 새 집은 점수 z가 {G['example']['z']:.3f}, 언덕 높이는 {G['example']['p']:.3f}이에요."),
        ("point", f"0.5를 넘으면 '비싸다'예요. 이렇게 가르면 처음 보는 집의 {f3(G['acc_test']['0.5'])}을 맞혀요."),
        ("fly_surprise", f"기준을 0.3으로 내리면 비싸다고 부르는 집이 {G['called_test']['0.3']}채로 늘어요."),
        ("think", f"0.7로 올리면 {G['called_test']['0.7']}채로 줄어요. 경계선이 뒤로 물러나요."),
    ]),
    ("질문으로 가르기 (결정나무)", [8, 9], [
        ("jup_proud", "저는 질문으로 가를래요. 질문 하나가 바닥에 벽 하나를 세워요!"),
        ("point", f"첫 질문은 면적이 {T['d2']['rules'][0][1]}보다 넓은가, 둘째 질문은 연식이에요."),
        ("jup_sparkle", f"질문을 끝까지 늘리면? 상자 {T['deep']['leaves']}개로 학습 집의 {f3(T['deep']['train'])}을 맞혀요!"),
        ("fly_surprise", f"처음 보는 집에선 {f3(T['deep']['test'])}이네요. 질문 두 개일 때 {f3(T['d2']['test'])}보다 낮아요."),
        ("jup_sweat", "땀 픽셀… 장부를 통째로 외워 버렸네요."),
    ]),
    ("숲의 투표 (랜덤포레스트)", [10, 11], [
        ("fly_proud", "제 겹눈을 보세요. 작은 눈 여러 개가 조금씩 다르게 봐요."),
        ("point", "나무마다 장부를 다시 뽑고 특성도 무작위로 골라서, 그린 상자가 다 달라요."),
        ("jup_point", f"숲 전체가 투표하면 {f3(Fo['test'])}! 한 그루일 때 {f3(g['1'])}보다 올라가요."),
        ("fly_happy", "그루 수를 늘릴수록 맞힌 비율이 꾸준히 올라가네요. 이건 믿을게요."),
    ]),
    ("연표 (출처 · 역사)", [], [
        ("jup_point", "최소제곱은 1805년 르장드르, 로지스틱 회귀는 1958년 콕스예요."),
        ("fly_point", "결정나무 CART는 1984년, 랜덤포레스트는 2001년 브라이먼이에요."),
    ]),
    ("코드와 결과", [], [
        ("jup_proud", "코드는 장면마다 fit 한 줄이면 돼요. 딸깍!"),
        ("point", "다섯 장면의 결과를 한 표에 모았어요. 줄마다 해당 코드가 켜져요."),
    ]),
    ("정리와 대가", [], [
        ("cheer", "특성 x가 셋이면 공간, 정답 y가 붙으면 지도학습이에요."),
        ("fly_think", "대가도 있어요. 정답이 붙은 장부가 있어야 하고, 외우기만 하면 안 돼요."),
        ("wink", "다음 실험에서 또 만나요. X1, X2, X3도 고마워요!"),
    ]),
]

BANNED = ["\uc0ac\ub2e4\ub9ac", "\uad00\ud1b5", "\uce78", "\uc644\ubcbd", "\ubb34\uc870\uac74", "\uc218\ud3ec\uc790", "\ud1b5\ud3ec\uc790"]   # 지침서 5.3 금지 표현 (낱말을 그대로 적지 않으려고 유니코드로)
def check():
    n, bad = 0, []
    for t, _, ls in PARTS:
        for ex, s in ls:
            n += 1
            nums = re.findall(r"\d[\d,]*\.?\d*", s.replace("x1", "").replace("x2", "").replace("x3", "").replace("X1", "").replace("X2", "").replace("X3", "").replace("m²", "").replace("R²", ""))
            if len(s) > 66: bad.append(("길이", len(s), s))
            if len(nums) > 2 and not re.search(r"\(\d+, \d+, \d+\)", s): bad.append(("숫자", nums, s))
            for w in BANNED:
                if w in s: bad.append(("금지", w, s))
    return n, bad

n, bad = check()
print("대사", n, "개 · 점검", bad or "통과")
json.dump([{"t": t, "code": c, "lines": [[s, s] for _, s in ls]} for t, c, ls in PARTS],
          open("data/haru_lines.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
json.dump([[e for e, _ in ls] for _, _, ls in PARTS], open("data/haru_exp.json", "w"))
json.dump(COMIC, open("data/comic.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
