# Content jo bahar banwana hai (owner ke liye, 5 Dec 2026)

**Naya tareeka (8 Dec 2026):** bahar ke AI ke copy-paste prompts, INPUT packets, files save karna aur wapas dena ab [CONTENT-PROMPTS.md](CONTENT-PROMPTS.md) me hai; neeche ki list wahi kaam ki purani detail hai.

Owner (5 Dec): "limit 97% khatam, jo content banana hai uski detail do, main build karwa kar dunga, baaki tum karo".
Ye file batati hai **kya banana hai, kis format me, kaise jaanchna hai aur kaise wapas dena hai**. Code, import, deploy,
Hinglish ki jaanch aur staging Claude karega.

## Kaam 1 (sabse bada): DSA ke lambe editorials, S0–S5

- **Kitne:** 1,672 DSA problems (`content/launch/S0`–`S5`, har problem ka `item.json`). 10 pehle se bane hain (pilot,
  inhe namoona maano), baaki **1,662**. Kaun bane hain: `grep -rl '"form": *"long"' content/launch --include=item.json`.
- **Namoone (pehle inhe padhwayein):** `content/launch/S5/intervals/problems/museum-solo-guard-duty/item.json` (L3),
  `content/launch/S2/frequency-arrays/problems/kth-smallest-by-counting/item.json` (L1),
  `content/launch/S5/dohraao-lists-and-stacks/problems/ring-road-chai-best-stretch/item.json` (L2).
- **Lambai (level ke hisaab se, code ke bina shabd, English aur Hinglish dono):** L0 ~3,000 · L1 ~5,500 · L2 ~9,500 ·
  L3 ~11,000. Gate 85% se kam par fail karta hai (L0 2,550 · L1 4,675 · L2 8,075 · L3 9,350). Level item.json me hai.
- **Style aur dhaancha:** [../EDITORIAL-STYLE.md](../EDITORIAL-STYLE.md), prompt [../../content/prompts/dsa-problem.md](../../content/prompts/dsa-problem.md),
  [STAGING-FINISH.md](STAGING-FINISH.md) §6.1 (gehraai ke niyam). Sab editorial ek jaise dhaanche me.
- **Kya badalna hai, har item me sirf ye:** editorial ka English text, uska Hinglish (`hi-Latn`) text,
  `editorial_length: {"form": "long"}`, aur `version` +1. **Statement, tests, reference solutions, checker,
  dry-run markers ko haath mat lagana** (badle to judge dobara chalega; na badle to import 0 runner call me ho jaata hai).
- **Jaanch (bhejne se pehle, har batch par):** `node scripts/content-validate.mjs --no-run <folder>` → PASS dono bhasha.
  C++/Java/Python ke daave (complexity, overflow, STL vyavhaar) sahi hon: pilot me bina review ke galat C++ daave chhap jaate.
- **Kahin ka text copy nahi:** LeetCode/Codeforces/TUF ya kisi aur site ka koi text, example ya test nahi (CLAUDE.md niyam).

## Kaam 2: lessons (owner ke writers), pehle 2 ka pilot

- **Pehle sirf 2:** briefs `docs/content/briefs/S1/dohraao-decisions.md` aur `docs/content/briefs/S2/dohraao-arrays.md`.
  Pilot theek lage tabhi baaki lessons ke briefs Claude banayega.
- **Format:** [../../content/WRITER-GUIDE.md](../../content/WRITER-GUIDE.md), template `docs/content/templates/lesson.md` aur
  `quiz.md`. Sirf **English** (Hinglish Claude karega). Front-matter (slug, title, stage, chapter), `## [kind] Heading`
  sections, `> [!NOTE]` callouts, `> [!STEPS]` slides, ```` ```cpp run ```` chalne wala code, 3–5 quick-check sawaal.
- **Pictures:** brief me maangi concept pictures, WebP/PNG, kam se kam 1600 px chaudi, har ek ka alt text + caption,
  `![alt](images/x.webp "caption")`. Har lesson ek folder (Markdown + `images/`).

## Kaam 3 (chhota): 26 DSA dry runs me step marker baantna

Trace harness (lane 2B) ek frame me ek line dikhata hai. Neeche wale items me ek step ka marker kai lines par hai.
**Theek:** pehla marker `S` hi rahe, doosre ka naam `S-2` (teesre ka `S-3`), teeno references (Python, C++, Java) me
usi kram me; step ka caption, focus, compare aur when (en + hi-Latn) `S-2` ke liye copy. `test-case-budget` jaise
"hidden test" wale me dry run ka stdin ek sample test ka ho. Version +1. Ye kaam Claude bhi kar sakta hai (chhota hai).
**8 Dec ki jaanch:** 4 items (`armstrong-number-check`, `rotate-queue-k`, `undo-typing-stack`, `window-max-multiset`)
me step teeno references me alag-alag ginti ki lines par hai: wahan `S-2` nahi banta, sirf har reference ki pehli line
ka marker rehta hai (CONTENT-PROMPTS.md P4, "fix kind 1b"). Patch `scripts/content-marker-patch.mjs` se jaanch kar
lagte hain.

Harness ki poori list (4 Dec, lane 2B, kuch items ki ek se zyada line):

```text
prime-check-flag: visual prime-flag-dry-run: step print is marked on lines 20, 22 of the cpp reference; a frame shows one line a step: give each line a step of its own
armstrong-number-check: visual armstrong-dry-run: step print is marked on lines 29, 31 of the cpp reference; a frame shows one line a step: give each line a step of its own
mess-bill-split: visual mess-bill-dry-run: step rest is marked on lines 12, 15 of the cpp reference; a frame shows one line a step: give each line a step of its own
test-case-budget: visual budget-dry-run: this stdin is a hidden test; trace a sample
erase-while-walking: visual erase-dry-run: step emit is marked on lines 37, 38, 45 of the cpp reference; a frame shows one line a step: give each line a step of its own
merge-two-sorted-lists: visual ledger-merge-dry-run: step tail is marked on lines 44, 48 of the cpp reference; a frame shows one line a step: give each line a step of its own
running-median-sets: visual median-dry-run: step drop is marked on lines 36, 38 of the cpp reference; a frame shows one line a step: give each line a step of its own
window-max-multiset: visual spread-dry-run: step leave is marked on lines 20, 22 of the java reference; a frame shows one line a step: give each line a step of its own
rotate-queue-k: visual roster-dry-run: step leave is marked on lines 54, 58 of the cpp reference; a frame shows one line a step: give each line a step of its own
undo-typing-stack: visual undo-typing-dry-run: step print is marked on lines 37, 42 of the java reference; a frame shows one line a step: give each line a step of its own
spiral-kth-cell: visual spiral-kth-dry-run: step found is marked on lines 15, 21, 28, 36 of the cpp reference; a frame shows one line a step: give each line a step of its own
cryptarithm-solver: visual letter-sum-dry-run: step next is marked on lines 56, 62 of the cpp reference; a frame shows one line a step: give each line a step of its own
longest-simple-path-grid: visual longest-walk-dry-run: end caption: $best is not known; only $out and $stdout
book-trolley-thickest: visual trolley-dry-run: step split is marked on lines 37, 44 of the cpp reference; a frame shows one line a step: give each line a step of its own
tray-stack-height: visual tray-stack-dry-run: step bad is marked on lines 11, 21 of the cpp reference; a frame shows one line a step: give each line a step of its own
coach-running-middle-score: visual coach-middle-dry-run: step move is marked on lines 16, 19 of the cpp reference; a frame shows one line a step: give each line a step of its own
rangoli-colour-pair-points: visual rangoli-dry-run: step total is marked on lines 27, 31 of the cpp reference; a frame shows one line a step: give each line a step of its own
village-tank-best-spots: visual tank-dry-run: step split is marked on lines 19, 21 of the cpp reference; a frame shows one line a step: give each line a step of its own
token-machine-repeat: visual token-machine-dry-run: step move is marked on lines 12, 15 of the cpp reference; a frame shows one line a step: give each line a step of its own
count-smaller-to-right: visual smaller-right-dry-run: step place is marked on lines 18, 29 of the cpp reference; a frame shows one line a step: give each line a step of its own
merge-two-queues: visual queues-dry-run: step rest is marked on lines 22, 26 of the cpp reference; a frame shows one line a step: give each line a step of its own
board-pointer-drill: visual drill-dry-run: step point is marked on lines 34, 37 of the cpp reference; a frame shows one line a step: give each line a step of its own
gullak-swap-days: visual gullak-dry-run: step add is marked on lines 31, 32 of the cpp reference; a frame shows one line a step: give each line a step of its own
mess-line-about-turn: visual about-turn-dry-run: step join is marked on lines 21, 27 of the cpp reference; a frame shows one line a step: give each line a step of its own
toy-train-coupling: visual toy-train-dry-run: step detach is marked on lines 27, 35 of the cpp reference; a frame shows one line a step: give each line a step of its own
laddoo-box-lightest: visual laddoo-lightest-dry-run: step empty is marked on lines 20, 30 of the cpp reference; a frame shows one line a step: give each line a step of its own
scorer-undo-redo: visual nets-undo-dry-run: step none is marked on lines 23, 31 of the cpp reference; a frame shows one line a step: give each line a step of its own
closest-equal-teams: visual teams-dry-run: step full is marked on lines 23, 28 of the cpp reference; a frame shows one line a step: give each line a step of its own
prime-check-flag v1
armstrong-number-check v1
mess-bill-split v1
test-case-budget v1
erase-while-walking v1
merge-two-sorted-lists v1
running-median-sets v1
window-max-multiset v1
rotate-queue-k v1
undo-typing-stack v1
spiral-kth-cell v1
cryptarithm-solver v1
longest-simple-path-grid v1
book-trolley-thickest v1
tray-stack-height v1
coach-running-middle-score v1
rangoli-colour-pair-points v1
village-tank-best-spots v1
token-machine-repeat v1
count-smaller-to-right v1
merge-two-queues v1
board-pointer-drill v1
gullak-swap-days v1
mess-line-about-turn v1
toy-train-coupling v1
laddoo-box-lightest v1
scorer-undo-redo v1
closest-equal-teams v1
```

## Wapas kaise dena hai

- Sabse aasaan: badle hue `content/launch/...` folders ek zip me (raaste wahi), ya ek branch/PR `claude/learn-v2` par.
- Batch me dein (jaise ek stage ya 100 items), har batch ke saath validator ka output.
- Claude karega: dobara validator + gates, Hinglish aur tathyon ki review (namoona), import (text-only raasta, runner 0
  call), staging, acceptance, tracker.

## Abhi Claude ke paas baaki (content nahi, code)

Wave 2 ka doosra aadha (2E–2H: lesson page, workspace, editorial screen, baaki), poori wave ka `main` PR + staging, phir
wave 3. Ye 8 Dec 01:00 UTC ke limit reset ke baad (check-in laga hai).
