"""index.html 만들기 — 틀에 실험 데이터·대사·그림·장면 코드를 넣는다.

순서 (저장소 맨 위 폴더에서)
  1) python3 tools/experiment.py      # data/supervised_run.json (시드 6)
  2) python3 tools/sprites.py         # 캐릭터 팩 → data/sprites.json (../fruitfly-lab-expressions 필요)
  3) python3 tools/write_lines.py     # data/haru_lines.json · haru_exp.json · comic.json (대사 점검 포함)
  4) python3 tools/build_page.py      # index.html
"""
import json, os

run = json.load(open("data/supervised_run.json", encoding="utf-8"))
sprites = open("data/sprites.json", encoding="utf-8").read()
s = open("tools/page_template.html", encoding="utf-8").read()
s = s.replace("__SCENES__", open("tools/scenes.js", encoding="utf-8").read())
s = s.replace("__HARU__", sprites)
s = s.replace("__DATA__", json.dumps(run, ensure_ascii=False, separators=(",", ":")))
lines = json.load(open("data/haru_lines.json", encoding="utf-8"))
comic = json.load(open("data/comic.json", encoding="utf-8"))            # 0번 파트: 만화로 보는 상황
lines = [{"t": comic["t"], "code": [], "lines": [[x, x] for x in comic["lines"]]}] + lines
exp = [comic["exp"]] + json.load(open("data/haru_exp.json", encoding="utf-8"))
comic["img"] = [x if os.path.exists(f"images/comic/{x}.webp") else None for x in comic["img"]]   # 아직 없는 그림은 표지로 대신
head = (f"const COMIC={json.dumps({k: comic[k] for k in ('img', 'faces', 'alt')}, ensure_ascii=False)},"
        f"COMIC_BASE='images/comic/',COVER_SRC='images/cover.webp';\n")
s = s.replace("__COMIC__", head + open("tools/comic.js", encoding="utf-8").read())
s = s.replace("__EXP__", json.dumps(exp))
L, G, T, F = run["linear"], run["logistic"], run["tree"], run["forest"]
f3 = lambda v: f"{v:.3f}"
cards = [
    {"name": "가장 가까운 평면", "val": f"R² {f3(L['r2_test'])}", "note": "선형회귀 · 처음 보는 100채", "col": "sum"},
    {"name": "S자 언덕", "val": f3(G["acc_test"]["0.5"]), "note": "로지스틱 · 기준 0.5", "col": "drop"},
    {"name": "질문 두 개", "val": f3(T["d2"]["test"]), "note": "결정나무 · 상자 4개", "col": "cyan"},
    {"name": "끝까지", "val": f3(T["deep"]["test"]), "note": f"학습 {f3(T['deep']['train'])} · 외워 버림", "col": "plain"},
    {"name": "숲의 투표", "val": f3(F["test"]), "note": "랜덤포레스트 · 100그루", "col": "sum"},
    {"name": "장부", "val": f"{run['n']}채", "note": "특성 x 셋 · 정답 y 하나", "col": "vio"},
]
lab = "https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html"
end = {"title": "EP.07 CLEAR!", "sub": "특성 셋 · 정답 하나 · 장면 다섯을 모두 봤어요", "cards": cards,
       "line": "완주! 공간에 점을 찍고, 평면·언덕·상자·숲으로 정답을 맞혔어요. X1, X2, X3도 고마워요!",
       "links": [["↺ 처음부터", ""], ["2층 실험실 ↗", lab]],
       "alt": f"EP.07 클리어: 평면 R² {f3(L['r2_test'])}, 로지스틱 {f3(G['acc_test']['0.5'])}, 질문 두 개 {f3(T['d2']['test'])}, 끝까지 {f3(T['deep']['test'])}, 숲 {f3(F['test'])}, 장부 400채. X1·X2·X3가 차례로 인사합니다."}
s = s.replace("__END__", f"const END={json.dumps(end, ensure_ascii=False)};\n" + open("tools/end.js", encoding="utf-8").read())
s = s.replace("__SCRIPT__", json.dumps(lines, ensure_ascii=False, separators=(",", ":")))
open("index.html", "w", encoding="utf-8").write(s)
print("index.html", len(s.encode()), "bytes")
