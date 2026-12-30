# Ant Colony Compiler

[![tests](https://github.com/kraewon7422/ant-colony-compiler/actions/workflows/test.yml/badge.svg)](https://github.com/kraewon7422/ant-colony-compiler/actions/workflows/test.yml)

You write a few rules for one ant. A small compiler turns them into a function, and a thousand ants
run it live. Trails, shortest paths and bridges come out of rules that never mention them. Then
evolution starts rewriting your rules to see if it can do better.

**▶ Live demo: https://kraewon7422.github.io/ant-colony-compiler/**

A Korean guide follows the English one. 한국어 설명은 아래에 있어요.

![Ant Colony Compiler: ants on the Field map with the rule editor and compiled JavaScript](screenshot.png)

## Why I made it

Ants find short paths without a map, a leader or a plan. Each one only reacts to what is under its
feet. I wanted a place where you can write those reactions yourself, in plain words, and see whether
a colony really does get smarter than any single ant. Writing the rules also turned into a small
programming language, so the project became a compiler as much as a simulation.

## The rule language

Rules run top to bottom, every tick, for every ant. A rule that fires with `stop` ends the turn.

```text
# Searching ants lay a home trail (B);
# ants carrying food lay a food trail (A).

if carrying and nest_here then deliver, turn around
if not carrying and food_here then grab, turn around

# Trails fade with age, so they point the right way.
if carrying then follow B, drop A 1 - age / 300
if not carrying then follow A, drop B 1 - age / 300

always wander 10
```

Every keyword has a Korean twin (`만약 운반중 이면 따라가기 B`), and the **한국어 / English** button
translates both the interface and your code. The compiler shows its tokens, its syntax tree and the
JavaScript it produces, and its error messages point at the exact word.

## What you can do

| | |
|---|---|
| **Maps** | Field, Two feeders (rich vs poor food), Maze, Double bridge, River, Korea, Ant Wars |
| **Paint** | Food, walls, water, antlion pits, erase |
| **Evolve** | A genetic algorithm mutates your rules in Web Workers and shows the best program it found |
| **Debugger** | Click any ant: its senses, which rules fired and why, its path, breakpoints, one-tick steps |
| **Ant Wars** | Two colonies with their own rules fight over food. Fights follow Lanchester's square law, colonies eat from a store and starve when it runs out |
| **Challenges** | 10 graded puzzles, 1–3 stars, scored on fixed seeds so luck doesn't decide them |
| **League** | Your rules, the presets and rule files you load play every pairing on both sides |
| **Korea map** | Real coastline and mountains. Ants start in Seoul and forage to six cities. Compare their footprints with the main rail lines |
| **Share** | Copy a link, save or open a rule file, copy results as a table for a spreadsheet |

Food has a quality, ants smell nearby food, remember the way home (with error that grows with
distance), slow down when loaded, sometimes miss a trail on purpose, and wake nestmates when they
come home with food. Each of these comes from a finding in the ant literature (references below).
The aim is to reproduce the trends those studies report, not their exact numbers.

## Some results

Measured with the code in this repo (1,200 ants).

**Ant Wars presets**, 4 seeds × both sides, 6,000-tick matches:

| | Raider | Defender | Army |
|---|---|---|---|
| **Forager** | 2–6 | 6–2 | 0–8 |
| **Raider** | | 7–1 | 1–7 |
| **Defender** | | | 0–8 |

It came out as a ladder, not rock–paper–scissors: the Army preset, which only fights when it has
more ants nearby, beats everything. Beating it is the last challenge.

**Korea map.** Footprints near the main rail lines (within about 20 km), 4 seeds, 4,000 ticks:
35 % with mountains, 27 % without. That band covers 18 % of the land. The map has no rivers,
roads or cities beyond the six food sites, so this is a loose comparison, not a claim that ants
would design a railway.

## Run

Open `ant-colony-compiler.html` in a modern browser. No install, no server, no build step.

- In-page tests: add `?test=1` to the URL.
- Same tests in Node: `node test.mjs` (42 tests; also run by GitHub Actions on every push).
- Language: `?lang=en` or `?lang=ko`.
- Keys: `Space` pause, `.` one tick (can be turned off in settings).

## How it is built

- One HTML file. `<script id="core">` holds everything that doesn't touch the page: the lexer,
  parser, code generator, the grid world, evolution, wars and challenges. The same core runs in
  the page, in Web Workers and in Node for the tests.
- Rules compile to a plain JavaScript function called once per ant per tick, so the simulation
  runs at about 1,400–2,600 ticks per second for 1,200 ants without drawing.
- Runs are deterministic: the same seed and rules give the same result, and watching an ant in the
  debugger doesn't change anything (there is a test for that).

## References

- Goss, Aron, Deneubourg & Pasteels (1989). Self-organized shortcuts in the Argentine ant. *Naturwissenschaften* 76.
- Deneubourg, Pasteels & Verhaeghe (1983). Probabilistic behaviour in ants: a strategy of errors? *J. Theor. Biol.* 105.
- Beckers, Deneubourg & Goss (1993). Modulation of trail laying in the ant *Lasius niger* in relation to its food source. *J. Insect Behav.* 6.
- Müller & Wehner (1988). Path integration in desert ants, *Cataglyphis fortis*. *PNAS* 85.
- Dussutour, Fourcassié, Helbing & Deneubourg (2004). Optimal traffic organization in ants under crowded conditions. *Nature* 428.
- Franks & Partridge (1993). Lanchester battles and the evolution of combat in ants. *Animal Behaviour* 45.
- Hölldobler & Wilson (1990). *The Ants*. Harvard University Press.

Map data: see `THIRD_PARTY_NOTICES.md`. License: MIT.

---

# 개미 군집 컴파일러 (한국어)

개미 한 마리가 따를 규칙을 몇 줄 쓰면, 작은 컴파일러가 그 규칙을 함수로 바꾸고 개미 천여 마리가
그대로 움직여요. 규칙에는 "길"이라는 말이 없는데도 흔적, 지름길, 다리가 생겨요. 그다음에는 진화가
내 규칙을 고쳐 쓰면서 더 나은 규칙을 찾아요.

**▶ 바로 해 보기: https://kraewon7422.github.io/ant-colony-compiler/**

## 왜 만들었나

개미는 지도도, 대장도, 계획도 없이 짧은 길을 찾아요. 한 마리 한 마리는 발밑에 있는 것에만
반응하는데도요. 그 반응을 직접 쉬운 말로 써 보고, 군집이 정말 한 마리보다 똑똑해지는지 눈으로
확인할 곳이 있었으면 했어요. 규칙을 쓰다 보니 작은 프로그래밍 언어가 됐고, 그래서 시뮬레이션이자
컴파일러가 됐어요.

## 규칙 언어

모든 개미가 매 틱 규칙을 위에서부터 실행해요. 위의 예시를 한국어로 쓰면 이래요.

```text
만약 운반중 그리고 둥지안 이면 배달, 뒤돌기
만약 아님 운반중 그리고 먹이위 이면 줍기, 뒤돌기
만약 운반중 이면 따라가기 B, 뿌리기 A 1 - 나이 / 300
만약 아님 운반중 이면 따라가기 A, 뿌리기 B 1 - 나이 / 300
항상 배회 10
```

**한국어 / English** 버튼을 누르면 화면 글자와 내가 쓴 코드가 함께 바뀌어요.

## 할 수 있는 것

- **지도 7개:** 들판, 먹이 둘, 미로, 두 갈래 다리, 강, 한국, 개미 전쟁
- **그리기:** 먹이, 벽, 물, 개미귀신 구덩이, 지우개
- **진화:** 유전 알고리즘이 백그라운드에서 규칙을 바꿔 보며 더 좋은 규칙을 찾아요
- **디버거:** 개미를 클릭하면 무엇을 느끼는지, 어떤 규칙이 왜 실행됐는지 보여 줘요. 중단점과 한 틱씩 실행도 돼요
- **개미 전쟁:** 두 군집이 각자 규칙으로 먹이를 두고 싸워요. 창고가 비면 굶어요
- **도전 10개와 리그전:** 별 1~3개로 채점하고, 정해진 시드로 겨뤄서 운에 좌우되지 않아요
- **한국 지도:** 실제 해안선과 산이 들어 있어요. 서울에서 출발한 개미의 발자국을 철도와 비교해 볼 수 있어요
- **공유:** 링크 복사, 규칙 파일 저장/열기, 결과를 표로 복사

## 실행

`ant-colony-compiler.html`을 브라우저로 열면 끝이에요. 설치도, 서버도 필요 없어요.
주소 끝에 `?test=1`을 붙이면 테스트 42개가 화면에서 돌아가요. Node가 있다면 `node test.mjs`로도 돌릴 수 있어요.

측정 결과와 참고 문헌은 위의 영어 부분에 있어요. 지도 데이터 출처는 `THIRD_PARTY_NOTICES.md`, 라이선스는 MIT예요.
