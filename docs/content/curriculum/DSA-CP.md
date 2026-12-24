# DSA + CP master curriculum (`dsa-cp` v1): zero se FAANG/MAANG job aur CF 2000-2200 / ICPC tak

**Status:** master draft, review ke baad (29 Nov 2026). Teen designers ke drafts (A: zero se job, B: CP rating ladder, C:
FAANG + bhasha) ko mila kar ek, phir teen critics (coverage, pedagogy, volume) ke issues lagaye. Machine-readable roop:
[`dsa-cp.json`](dsa-cp.json) (isi folder me). Is file ki saari ginti usi JSON se banti hai, aur ek node check ne jaancha hai
ki JSON ke `totals` asli jod ke barabar hain (kaunse checks, §18 me). Jo critic fix nahi lagaye ya badal kar lagaye, unki
wajah aakhri section "Review notes" (§20) me hai.

**Owner ki maang (Hinglish me, saar):** bilkul zero se (jisko coding/programming kuch nahi aata) shuru karo; topics ka
sahi kram; har topic ka detailed reading chapter; phir itne sawaal ki sabse kamzor bachcha bhi seekh jaaye; bhasha
**C++ aur Java**; do lakshya: (a) FAANG/MAANG aur top startups me job, (b) Codeforces 2000-2200 rating aur ACM ICPC.
Sawaalon ki ginti jitni zaroori ho. Isse Learn launch karo, phir aage dekhenge.

**Jin standards par khada hai (repo paths):** `docs/learn/PROBLEM-STANDARD.md` (L0-L4, tests ke niyam),
`docs/content/CONTENT-FORMAT.md` (`lesson@1`, `dsa-problem@1`, `mcq@1`, `system-design@1` kata, placement),
`docs/learn/EDITORIAL-STYLE.md` (4 kadam), `docs/learn/CONTENT-CATALOG.md` §2 (A2, B1-B4 ka purana plan, §13 me mapping),
`docs/LEARN-V2.md` §3.

---

## 0. Owner ke liye saar (2 minute)

- **Ek track `dsa-cp`, 13 stages, 60 modules, 284 chapters, 3,617 original sawaal**
  (L0 625 · L1 770 · L2 1,124 · L3 1,072 · L4 26), 588,300 shabd reading, 1,832 quiz MCQ. Har chapter = ek reading lesson + hal kiye udaharan +
  dry-run visual + quiz + practice ki seedhi. Review se pehle 241 chapters / 2,977 sawaal the; teeno critics
  ke fix milkar +640 sawaal aur net +43 chapters laaye: 34 bilkul naye, aur 8 bhaari chapters
  17 chhote chapters me toote (har algorithm ko apni jagah).
- **Ek tana (trunk), do manzil.** S0-S7 sab ke liye (159 chapters, 2,211 sawaal): zero se DP tak.
  Uske baad fork: **job raasta S8** (SDE-1 / new grad interview finish) aur **CP raasta S9-S12** (CF 1300 → 2200 aur
  ICPC). Dono bhi kar sakte hain.
- **Samay (imaandar andaaza, kamzor learner):** job raasta ~1,486 ghante, CP raasta ~2,874 ghante (14 ghante/hafta
  par job ~2.0 saal, CP ~3.9 saal; 20 ghante/hafta par kaafi kam; jo basics jaanta hai wo fast lane se). Mastery
  ke niyam se (har chapter ke ~80% sawaal) job ~1,231, CP ~2,357 ghante. **CF 2000-2200 sirf syllabus se nahi aata:**
  S9 se har hafte rated/virtual contests aur upsolve chahiye (§10).
- **Launch v1 = S0-S3 poora: 68 chapters, 920 sawaal** (L0 597 · L1 297 · L2 26 · L3 0 · L4 0). S3 ke checkpoint ka reserved pool
  (pehla set + retake: 78) jod kar 998, yaani CONTENT-FORMAT ke DSA launch scope (1,000) ke andar. Launch
  ek asli milestone par khatam hota hai: S3 ka "driving test" (CF 800-1000, DSA-ready, pehla timed contest). Uske 3-4
  hafte baad v1.1 (`s4-array-techniques` + `s4-hashing`), phir 5 waves (§15).
- **Launch se pehle owner ki haan chahiye:** editorial ki bhasha (C++/Java), L0 editorial 800 shabd, `lesson.course: dsa`,
  timed checkpoint set aur hidden pool (§16, §19).

| Stage | Kya seekhega | Iske baad kya khulta hai | Sawaal |
|---|---|---|---|
| S0 | Pehla program, output ka niyam, error padhna | Programming ki neev (S1) | 32 |
| S1 | Variables, bade number, input, overflow, if-else, loops, base badalna, patterns, T test cases | Service-company coding round ka pehla sawaal | 285 |
| S2 | Functions, arrays (function me bhi), record type, 2D grid, strings, pehli recursion | Service-company coding round; CF 800 | 313 |
| S3 | Complexity ka maths, Big-O, memory, class/object, STL/Collections + lambda, local setup + debugger, fast I/O, bhasha ke jaal, interview ki neev, pehla timed contest | DSA shuru karne ki taiyaari; CF 800-1000 (**launch v1 yahin khatam**) | 290 |
| S4 | Prefix sums, two pointers, in-place tricks, sliding window, hashing + string patterns, binary search (partition bhi), greedy, bits, mod | Interview easy-medium; CF 1000-1300 (Pupil) | 446 |
| S5 | Recursion tree, backtracking, merge/quick sort, pointer → linked list, stack/queue, monotonic, amortized, PQ patterns, intervals | Phone screen ke medium; CF ~1400 | 306 |
| S6 | Trees, heap andar se, BST, trie, graphs, BFS/0-1 BFS, Dijkstra, Bellman-Ford, DSU, MST | Onsite ke medium-hard; CF 1400-1600 | 308 |
| S7 | DP: recursion → memo → table → space; saare classic parivaar + minimax | Fork: job (S8) ya CP (S9) | 231 |
| S8 | Interview II, design-DS (composite bhi), randomized/maths, pattern pehchaan, hard set, OA, C++/Java deep dive, OOP + SOLID, machine coding katas, 12 mocks | **SDE-1 / new grad: FAANG/MAANG aur top startup interviews** | 135 |
| S9 | Contest craft, Java speed, big numbers, observations, nCr, constructive, greedy proofs, binary trie, sweep, interactive, games | CF 1300-1600 (Specialist) | 277 |
| S10 | Fenwick, segment tree, LCA, functional graphs, MST II, bridges/SCC, DP II + bitset, hashing/KMP/Z, CRT/phi/Lucas, EV, geometry I, 1800 ad-hoc, ICPC team ki shuruaat | CF 1600-1900 (Expert); ICPC medium | 462 |
| S11 | Core: hard ad-hoc, greedy + DP + ginti, persistent/Mo/treap, DSU II, CHT/D&C, advanced counting; ICPC: HLD, centroid, flows, SA/SAM, FFT, geometry III | **CF 1900-2200 (Candidate Master)**; ICPC hard | 432 |
| S12 | Contest strategy, blind sets, notebook, ICPC team mocks | **ICPC regional medal-zone**, 2000-2200 banaye rakhna | 100 |

## 1. Lakshya aur "ho gaya" ka saboot

| Lakshya | Kahan tak | Saboot (stage checkpoint) |
|---|---|---|
| Pehla program, error se dosti | S0 | 10 chhote sawaal, bina time, 8/10 |
| Service-company coding round | S2 | Mini-contest 6/8 + 'bolkar samjhao' (sirf feedback) |
| DSA ki bhasha taiyaar, CF 800-1000 | S3 | Bhasha ka driving test 5/7 + 20 MCQ (**launch v1 yahan khatam**) |
| Interview easy-medium, CF ~1200 | S4 | Div 3 jaisa virtual contest 4+ + mock #1 |
| Interview medium (phone screen), CF ~1400 | S5 | Virtual 3-4 + mock #2 |
| Interview medium-hard (onsite), CF ~1600 | S6 | Virtual 3+ + mock #3 + OA simulation |
| DP medium-hard, CF ~1700 | S7 | DP marathon 4/6 ("state likho"; job raasta CF ≤ 1700) + mock #4 |
| **SDE-1 / new grad: FAANG/MAANG + top startups** | **S8** | **Poora mock loop (3 round + machine-coding kata) rubric par 'hire' + OA 2.5/3** |
| SDE-2+ | S8 + LLD/HLD tracks | Upar wala loop + LLD aur HLD tracks ke checkpoints |
| CF 1500-1600 (Specialist) | S9 | 4 virtual contests, performance 1500+ |
| CF 1800-1900 (Expert) | S10 | 5 virtual contests, 3 me 1800+ + ICPC mini-mock |
| **CF 2000-2200 (Candidate Master)** | **S11** | **6 virtual contests, 3 me 2100+ + ICPC regional mock 7+/12** |
| **ICPC regional medal-zone** | **S12** | **3 rated contests 2000+, 3 team mocks (2 me medal-zone), tested notebook** |

**Seedhi baat:** koi course rating ki guarantee nahi deta. S9-S12 ke 1,271 sawaal technique sikhate hain; rating ke
liye volume aur contest ka anubhav bhi chahiye. Isliye S9 se har hafte 1 live rated contest (learner ka apna account) + 1
virtual + upsolve (§10 ka kram: kuch Parikshaa ke original sets, baaki learner ke apne account par public past contests).
Ye baat learner ko `virtual-contests-and-rating-plan` me saaf batayi jaati hai. App me rating ka "vaada" nahi, sirf raasta
aur progress ka data. Isi tarah S8 ka saboot **SDE-1 / new grad** loop ka hai; SDE-2+ ke rounds (HLD, LLD) ke liye LEARN-V2
ke apne tracks hain, aur `hiring-process-and-behavioral` unka nakshaa deta hai.

## 2. Teen drafts se kya liya, kya badla

**Dhaancha A se** (zero se job): sabse mazboot shuruaat. S0-S2 me ek idea = ek chhota chapter, har chapter me 10-20 aasan
reps, har module ke baad dohraao. Rep ladder (warm-up, nayi kahani, twist, stretch), mastery ka niyam, interleaving, spiral,
checkpoint + repair path, chhodne ki wajahon ki table, aur trunk ke baad fork bhi A se hain.

**C se graft** (FAANG + bhasha): DSA se pehle poori **bhasha ki stage (S3)**: complexity, memory, class/object,
generics/boxing, STL vs Collections side-by-side, fast I/O aur bhasha ke jaal. Har interview pattern ka apna chapter
(prefix + hash map, fixed/variable window, binary search boundaries, monotonic stack/deque, heap patterns, intervals). Poori
**interview stage (S8)**: 45 minute ka script, design-DS ke chapters, pattern playbook, hard set, OA strategy, C++/Java deep
dive, concurrency, machine coding, 12 mocks + loop. Mock rubric (1-4) aur pattern → chapter ka nakshaa (§11) bhi C se hain.

**B se graft** (CP ladder): 2000-2200 ka poora CP coverage (S9-S11). Har stage ke aakhir me **topic-blind ladder** (800 →
1900-2200), contest skills ka dhaaga S3 se (aakhir me dher nahi), ICPC team ka plan, reserved checkpoint pool, aur CP
chapters ke bahut saare C++/Java notes B se hain.

**Duplicates hataaye (drafts me ek cheez kai jagah thi, master me ek baar):**
- vector/ArrayList 2 jagah (S2 + toolkit) → S2 me parichay, S3 me `containers-overview` (andar se, deque, pair/record).
- "strings in depth" (C) S2 ke 4 string chapters se dohra tha, isliye hataya; interview level ka string kaam ab S4
  `string-interview-patterns` me (review ke baad).
- OOP ke teen chapter (C) + struct (A) → S2 me record type, S3 me `classes-and-objects-for-dsa` (DSA jitna), aur chaar stambh
  + SOLID S8 `oop-pillars-and-design-principles` me (machine coding se theek pehle).
- Har stage ka "dohraao" (A) aur "ladder" (B) ek hi stage-end chapter hain: mixed, bina tag, "10 aam galtiyan" ke saath.
- Upsolving aur galti-diary teeno drafts me alag jagah thi, ab ek chapter (`upsolving-and-practice-log`).
- Local setup do drafts me tha, ab S3 `local-setup-and-debugger` me ek baar (sab ke liye); S9 `cp-setup-and-templates` sirf
  contest template aur ek-command stress script.
- A ke teen "mixed interview" sets C ke `pattern-recognition-playbook` + `hard-interview-set` me mile.
- LCA, SCC/2-SAT, sweep/compression, ternary search jaise topics drafts me alag naamon aur alag band par the; master me har ek
  apne band par ek baar (LCA ka interview roop S6 me, binary lifting S10 me).
- S0 me verdicts sirf `hello-world-in-studio` me (S3 `reading-cp-statements` me sirf CP wale MLE/Idleness); transpose/rotate/spiral sirf S4 `matrix-patterns` me; modulo ke niyam sirf
  `modular-arithmetic-and-fast-power` me.

**Kram ki galtiyan theek ki (koi cheez sikhane se pehle use nahi; har `prereqs` pehle aata hai, machine ne jaancha):**
1. Bhasha aur complexity ki poori stage (S3) har DSA chapter se pehle, C ki tarah.
2. Recursion tree (S5) merge/quick sort se pehle. C me sorting recursion module se pehle aata tha.
3. PQ ka API (S3) → PQ patterns (S5, sirf library PQ) → trees (S6) → heap andar se (S6, `heap-internals`) → Dijkstra/MST (S6).
4. Monotonic deque (S5) → 0-1 BFS (S6) → DP tez karna (S10 `dp-optimizations-intro`).
5. CP wale edge-list trees (S6) → tree DP (S7) → rerooting (S10) → centroid (S11).
6. Segment tree (S10) → DP + data structures (S10) → CHT/D&C (S11). Bridges (S10) → SCC (S10) → 2-SAT, block-cut tree (S11).
7. Binary search on answer (S4) → reals/ternary (S9) → BS 1800 par (S10) → parallel binary search (S11).
8. Drafts ke notes me purane stage number the; sab master ke number par theek kiye.

**Review ke baad kya badla (saar; poori list §20 me):**
- **Pehle use, baad me sikhana, sab hataya:** S0 me code se pehle graded code nahi (`what-is-a-program` me sirf quiz);
  functions se pehle function stub nahi (starter ki "fading ladder", §5d); `scope-and-parameter-passing` aur
  `structs-and-classes-basics` arrays ke baad; lambda (`sorting-with-comparators`), Java exceptions (`errors-are-friends`)
  aur bada-stack Thread ki line (`recursion-tree-and-leap-of-faith`) ab sikhaye jaate hain; pointers apne chapter
  (`pointers-and-references`, linked list se theek pehle); hash map ordered map se pehle; `big-integers-and-precision`,
  `stress-testing-advanced-and-templates` aur ICPC format/roles S12 se S9/S10 me, jahan unki zaroorat pehle padti hai;
  interview rubric aur OA format S3 `interview-basics-and-mock-rubric` me, S4 ke pehle mock se pehle.
- **Kamzor learner ke liye:** naya `math-for-complexity` (log, 2^k, jod ke formule), `local-setup-and-debugger`,
  module-end dohraao (ab 15), S4-S7 ke naye technique chapters me L1 "haath garam" reps, DP ki drills 20 tak,
  Java ka `In` dabba (S1-S2 me FastReader band), English dheere-dheere (§5d).
- **CF 2000-2200 ka asli kaam:** S10 me naya module `s10-adhoc` (greedy/observation, constructive/maths, BS + two pointers,
  sab 1600-1900 par); S11 me `greedy-dp-and-counting-2000`, constructive 24, ladder 50; L4 (16 S11 me, 10 S12 me)
  sirf jahan range 2400 tak jaata hai. S11 ke chapters **core / ICPC-pehle / stretch** me baante (§4).
- **ICPC ke liye gehrai:** geometry III (circles, half-planes), number theory split + Lucas + BSGS, advanced counting, flows
  + Hungarian, block-cut tree, virtual tree, CDQ, suffix automaton, slope trick, bitset, MST II, notebook ka snippet → chapter
  nakshaa.
- **Job ke liye:** in-place array tricks, partition binary search, string interview patterns, randomized/maths, composite
  designs, OOP + SOLID, machine coding katas, non-coding OA, SDE-1 ka saaf daava.

**Ginti ka faisla:** S0-S2 me A ki ginti (har idea par 10-20 L0); S3-S7 me B/C ke beech (har technique 12-26); CP stages me
B ki ginti, par ab zyadatar technique ko 8-12 sawaal band par (critic: pakadne ke liye itne chahiye; chhote tukde jaise `functional-graphs`, `euler-paths` 6-6), aur L4 sirf stretch.
Kul 3,617: owner ne kaha ginti jitni zaroori ho; teen critics ke fix jud kar ye bana. Kam karna ho to §19 #1 dekho.

## 3. Ek nazar me

| Stage | Naam | Target | Modules | Chapters | Sawaal (L0 / L1 / L2 / L3 / L4) | Kul | Shabd | MCQ | Ghante* |
|---|---|---|---|---|---|---|---|---|---|
| S0 | Shuruaat: zero se pehla program | Koi rating nahi · absolute beginner (L0) | 2 | 5 | 32 / 0 / 0 / 0 / 0 | **32** | 8,300 | 34 | ~13 |
| S1 | Neev 1: variables, input, faisle aur loops | L0 Basics · service-company coding round ka pehla sawaal | 3 | 19 | 268 / 17 / 0 / 0 / 0 | **285** | 32,100 | 136 | ~97 |
| S2 | Neev 2: functions, arrays, strings aur recursion ka pehla swaad | L0-L1 · CF 800 · service-company coding round | 4 | 21 | 246 / 67 / 0 / 0 / 0 | **313** | 35,900 | 150 | ~115 |
| S3 | Bhasha ki taaqat: complexity, STL/Collections aur pehla contest | CF 800-1000 · interview warm-up · OA ke liye bhasha taiyaar | 5 | 23 | 51 / 213 / 26 / 0 / 0 | **290** | 45,550 | 169 | ~147 |
| S4 | DSA 1: array techniques, hashing, binary search, bits aur maths | CF 1000-1300 · interview easy-medium | 5 | 29 | 10 / 200 / 217 / 19 / 0 | **446** | 60,800 | 198 | ~306 |
| S5 | DSA 2: recursion, backtracking, linked list, stack-queue, heaps aur greedy | CF 1200-1500 · interview medium (phone screen) | 5 | 23 | 14 / 100 / 169 / 23 / 0 | **306** | 47,750 | 154 | ~227 |
| S6 | DSA 3: trees, BST, trie aur graphs | CF 1300-1700 · interview medium-hard (onsite) | 5 | 23 | 4 / 84 / 185 / 35 / 0 | **308** | 49,350 | 146 | ~245 |
| S7 | Dynamic programming: recursion se table tak | CF 1400-1800 · interview medium-hard | 4 | 16 | 0 / 68 / 125 / 38 / 0 | **231** | 34,450 | 101 | ~188 |
| S8 | Interview mastery: design rounds, pattern pehchaan, OA aur mocks (job raasta) | SDE-1 / new grad: FAANG/MAANG aur top startups ke coding rounds: OA + phone screen + onsite (45 min me 2 medium ya 1 medium + 1 hard) + design-DS aur machine coding | 5 | 23 | 0 / 0 / 86 / 49 / 0 | **135** | 49,200 | 161 | ~149 |
| S9 | CP 1: Pupil se Specialist (CF 1300-1600) | CF 1300-1600 (Pupil → Specialist) | 5 | 23 | 0 / 21 / 181 / 75 / 0 | **277** | 48,000 | 140 | ~262 |
| S10 | CP 2: Specialist se Expert (CF 1600-1900) | CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal | 8 | 35 | 0 / 0 / 117 / 345 / 0 | **462** | 79,200 | 208 | ~555 |
| S11 | CP 3: Expert se Candidate Master (CF 1900-2200) | CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal | 7 | 39 | 0 / 0 / 0 / 416 / 16 | **432** | 89,400 | 205 | ~592 |
| S12 | Contest craft aur ICPC: team, notebook aur regionals | CF 2000-2200 banaye rakhna · ICPC regional medal-zone | 2 | 5 | 0 / 0 / 18 / 72 / 10 | **100** | 8,300 | 30 | ~128 |
| **Kul** | | | **60** | **284** | **625 / 770 / 1124 / 1072 / 26** | **3,617** | **588,300** | **1,832** | **~3,023** |

\* Ghante ka andaaza kamzor learner ke liye: padhna 100 shabd/minute, har worked example 10 minute, har MCQ 1.5 minute,
har sawaal L0 15 · L1 25 · L2 45 · L3 75 · L4 120 minute (koshish + editorial + upsolve). Checkpoints aur live contests alag.
Ye niyam se nikla andaaza hai, naapa hua nahi. L0 editorial 800 shabd (§5d) maan kar L0 ka 15 minute theek rehta hai.

```
S0 → S1 → S2 → S3 → S4 → S5 → S6 → S7 ─┬─→ S8                    Job: SDE-1 (FAANG/MAANG, top startups)
(zero) (neev) (bhasha) (DSA 1-3)   (DP) └─→ S9 → S10 → S11 → S12   CP: CF 1600 → 1900 → 2200, ICPC
      └──── launch v1 = S0-S3 ────┘
```

## 4. Do raaste, fast lane aur samay

| Raasta | Stages | Chapters | Sawaal | Ghante* | 14 ghante/hafta | 20 ghante/hafta |
|---|---|---|---|---|---|---|
| Trunk (dono ke liye) | S0-S7 | 159 | 2,211 | ~1,338 | ~96 hafte | ~67 hafte |
| **Job** (SDE-1: FAANG/MAANG, top startups) | S0-S7 → S8 | 182 | 2,346 | ~1,486 | ~106 hafte | ~74 hafte |
| **CP + ICPC** (CF 2000-2200) | S0-S7 → S9-S12 | 261 | 3,482 | ~2,874 | ~205 hafte | ~144 hafte |
| Sab kuch | S0-S12 | 284 | 3,617 | ~3,023 | ~216 hafte | ~151 hafte |
| Fast lane job (basics aate hain) | S3-S8 | 137 | 1,716 | ~1,262 | ~90 hafte | ~63 hafte |
| Fast lane CP | S3-S7 → S9-S12 | 216 | 2,852 | ~2,650 | ~189 hafte | ~133 hafte |

- **Job raasta:** S0 → S7 → S8. Top startups ke hard rounds ke liye ye electives prereq-closed hain (job raasta ke bahar
  sirf yahi 10 chapters, 138 sawaal, kuch aur nahi chahiye): `cp-setup-and-templates`, `observations-and-invariants`, `debugging-under-time`, `div2-abc-speed`, `fenwick-tree`, `segment-tree-basics`, `bridges-and-articulation-points`, `string-hashing`, `kmp-and-z-function`, `manacher-and-palindromes`.
  (`fenwick-tree` ab sparse table par nirbhar nahi; `observations-and-invariants` ab `cf-800-archetypes` +
  `dp-pattern-recognition` par; `bridges-and-articulation-points` trunk ke graphs par. Machine ne jaancha.)
- **CP raasta:** S0 → S7 → S9 → S12. S8 optional (design rounds CP me nahi aate), par CP wale ko bhi aakhir me interview
  dena hota hai, isliye S8 ke `pattern-recognition-playbook` aur mocks suggest hain. Java learner ke liye S9 me optional pul
  `cpp-for-java-learners`: CF 2000+ aur ICPC ke liye C++ behtar (S0 `how-to-learn-coding` me hi saaf bataya jaata hai).
- **Sirf CF (ICPC nahi) wala learner, S11 me:** pehle **core** chapters + `ladder-1900-2200` (18 chapters,
  238 sawaal). `ladder-1900-2200` ke prereqs me sirf core hain. **ICPC-pehle** chapters (18,
  172 sawaal) `icpc-notebook` ke prereqs hain, CF ladder ke nahi. **Stretch** (3,
  22 sawaal) sabse aakhir. JSON me iska alag field nahi hai (shape tay hai, §20); yahi list source hai:
  - Core: `merge-sort-tree-and-dynamic-segment-tree`, `persistent-segment-tree`, `treaps-and-implicit-keys`, `sqrt-decomposition-and-mo`, `weighted-and-parity-dsu`, `small-to-large-and-dsu-on-tree`, `convex-hull-trick-and-li-chao`, `divide-and-conquer-dp`, `sos-dp`, `advanced-dp-states`, `euler-paths`, `advanced-counting`, `primality-and-randomized-algorithms`, `constructive-and-adhoc-hard`, `interactive-problems-advanced`, `advanced-search-techniques`, `greedy-dp-and-counting-2000`, `ladder-1900-2200`.
  - ICPC-pehle: `heavy-light-decomposition`, `centroid-decomposition`, `virtual-tree-and-tree-hashing`, `cdq-divide-and-conquer`, `max-flow-and-min-cut`, `bipartite-matching-hall-and-konig`, `min-cost-flow-and-assignment`, `two-sat`, `biconnected-components-and-block-cut-tree`, `suffix-array-and-lcp`, `aho-corasick`, `suffix-automaton`, `fft-and-ntt`, `mobius-and-multiplicative-functions`, `number-theory-advanced`, `linear-algebra-for-cp`, `convex-hull-and-sweep-line`, `geometry-circles-and-half-planes`.
  - Stretch: `knuth-and-aliens-trick`, `slope-trick-basics`, `rollback-dsu-and-offline-connectivity`.
- **ICPC team** S9 ka checkpoint paas hone par banti hai (CF ~1600); S10 ke module `s10-icpc-team` me format aur roles, aur
  S10 ke checkpoint me team mini-mock.
- **Fast lane (basics aate hain):** S0-S2 ke checkpoints ek-ek karke placement test ki tarah do; pass to seedha S3.
  S3 phir bhi poora karo, kyunki STL/Collections, local setup aur bhasha ke jaal wahi sikhate hain. Recursion aur DP walon
  ko `recursion-tree-and-leap-of-faith` aur `dp-introduction` phir bhi padhna chahiye.
- **Placement test** = stage ka checkpoint. Kisi bhi stage ka checkpoint pehle de kar aage ja sakte hain.

## 5. Platform par ek chapter kaise aata hai

### 5a. Ek chapter ke hisse (5 mukhya, 4 saath wale)

| Hissa | Content type | JSON field | Niyam |
|---|---|---|---|
| **Reading** | `lesson@1` (`course: dsa`, §16) | `reading.sections`, `target_words`, `objectives` | 1,200-2,500 shabd; **S0-S2 me 1,800 tak**. `est_minutes` model se: shabd/100 + udaharan × 10 + MCQ × 1.5 (S1-S2 ka aam lesson ~70 minute: padhna ~17 + udaharan ~45 + quiz ~10; ye imaandari se dikhao, "8-15 minute" nahi, aur lesson ko 2 baithak me todne ka 'yahan ruko' nishaan do). Section titles JSON me kram se. `objectives` → lesson `outcomes` |
| **Hal kiye udaharan** | `lesson@1` `example` sections | `worked_examples` | Har udaharan ke `code` array me **C++ aur Java dono** blocks, `runnable: true` + `expected_output`, Studio me Run. Hal EDITORIAL-STYLE ke 4 kadam par |
| **Dry-run visual** | section ka `visual` (frames) | `visual_dry_run` | Algorithm wale chapter me kam se kam ek slider (5-12 frames). Meta aur ladder chapters me nahi |
| **Quiz** | lesson `quiz` (mcq, `prep_lesson_quiz`) | `quiz_mcq` | 3-10 (schema ki seema). Output batao (dono bhasha), Parsons (lines ka kram), "galti kahan hai", complexity batao. **Har stage ke pehle chapter ke quiz me 5 MCQ pichhli stage par** |
| **Practice ki seedhi** | `dsa-problem@1` × N | `problems` (L0-L4) | Sawaal L0 → L4 kram me, har level ke andar `rating` ke kram me. Har ek ka apna statement, tests, 5 bhasha ke references, editorial `[[code-tabs]]` + `[[visual:id]]` ke saath |
| Khud karo (S0-S3) | lesson `hands_on` | section "Khud karo (hands-on)" | Ek C++ aur ek Java task (schema 3 tak deta hai); starter fail, solution pass |
| C++/Java farq | lesson `note` section | `cpp_notes`, `java_notes` | Har chapter me ek box, dono alag aur asli jaal ke saath; saar §9 me |
| Revision card | lesson `revision_card` | section "Saar aur revision card" | Galat jawab aur revision flow **1-3-7-21-60-120 din** me jaata hai (lamba raasta, isliye 21 par nahi rukte) |
| **Stage checkpoint** | timed set (reserved pool) | stage `checkpoint` | §8. Pool ke sawaal practice me kabhi nahi aate; pool ki ginti har stage ke `checkpoint` text me |

**Section → `lesson@1` kind:** pehla section `why`; beech ke `concept`; "Hal kiye udaharan" / "Mixed worked examples"
`example`; "Dry run ..." `concept` (visual ke saath); "C++ aur Java ..." `note`; "Aam galtiyan ..." / "Galat-fehmi: ..." / "10
sabse aam galtiyan" `misconception`; "Interview ... / Contest me ... / Sawaal-jawab ..." `interview` (`qa` ke saath);
"Saar aur revision card" `summary`. Isse har chapter me schema ke zaroori kinds aa jaate hain.

**Bina `dsa-problem@1` wale chapters (11):** `how-to-learn-coding`, `what-is-a-program` (sirf quiz, kyunki learner ne
abhi code type nahi kiya), dono deep dives, `concurrency-basics`, `oop-pillars-and-design-principles`, `machine-coding-round`
(in sab me 5 bhasha ka deterministic reference ban hi nahi sakta: inki practice `mcq@1` output-predict sets, `hands_on` aur
`system-design@1` LLD katas me, DSA ginti se bahar), `hiring-process-and-behavioral`, `icpc-format-and-rules`, aur dono
optional pul (`cpp-for-java-learners`, `java-for-cpp-learners`: ye pehle ke 8 sawaal placement se dobara rakhte hain, naye
nahi, isliye ginti me double nahi).

### 5b. Track me jagah (`placement`)

- Bundle manifest me ek track: `{slug: "dsa-cp", modules: [JSON ke 60 module titles isi kram me], free_modules: N}`.
  `modules` ki ginti par schema me koi seema nahi; `free_modules` max 60 hai, aur yahan 60 hain.
- Chapter ka lesson module me `position` p par, uske sawaal p+1, p+2, ... par (aasaan se mushkil), phir agla chapter.
  Placement me chapter ka alag field nahi hai, isliye kram hi chapter batata hai.
- Sawaal ka slug uski apni kahani se banta hai, chapter se nahi (slug kabhi nahi badalta, chapter ka kram badal sakta hai).
  Ek sawaal 5 tracks tak me rakha ja sakta hai (`placement` maxItems 5). Isliye S0-S2 ke L0 sawaal Basics track me bhi aa
  sakte hain, aur optional pul chapters pehle ke sawaal dobara rakhte hain.
- Level → difficulty: L0/L1 `easy`, L2 `medium`, L3/L4 `hard` (CONTENT-FORMAT §2b). Tags: chapter ka topic + pattern.

### 5c. Practice ki seedhi (har chapter ke `problems` isi kram me)

| Hissa | Kya | Level | Lagbhag hissa |
|---|---|---|---|
| A. Haath garam | Worked example se 1-2 cheez badli (S4-S7 ke technique chapters me 2-3 L1 clones) | Chapter ka sabse neeche ka level | 30% |
| B. Wahi idea, nayi kahani | Same pattern, alag kahani aur constraints | Wahi level | 40% |
| C. Ek twist | Edge case ya do idea jodna | Ek level upar | 20% |
| D. Stretch ⭐ (optional) | Agle chapter/level ka swaad | Ek level upar | 10% |

- **S0-S2 me (lagbhag sab L0):** rung C/D ka matlab "mushkil L0" hai (do idea jode, edge case), level badalna nahi. Generator
  har S0-S2 chapter ke L0 ko 30/40/20/10 me baant kar rung batata hai (jaise `for-loop` ke 16: A 5, B 6, C 3, D 2). L1 sirf
  asli CF-800 sawaal ke liye. JSON me `rungs` field nahi (shape tay), niyam yahi hai.
- **S4 ki seema:** S4 ke L2 `rating` ≤ 1500; `binary-search-on-answer`, `binary-search-boundaries`, `prefix-sum-with-hashmap`,
  `two-pointers`, `sliding-window-variable` ke L3 ⭐ stretch hain (mastery me nahi ginte).
- **S11 ki entry:** har chapter ke pehle 2 L3 `rating` 1900-2000 (S11 ke L4 → L3 badlaav se yahi bane), phir 2100-2300.
- **Agla level kab khulta hai:** pichhle level ke ~60% AC par, ya "skip test" se (us level ke 3 sawaal 60 minute me).
- **Chapter "pakka" (mastery):** A aur B ke saare + C ke aadhe, ya 5 lagataar sahi bina hint. Stretch checkpoint me nahi ginta.
- **Interleaving:** har set ke ~10% sawaal pichhle 2-3 chapters ka skill jodte hain, aur statement par topic ka tag nahi hota.
  Ladder aur dohraao chapters me tag AC tak chhupa rehta hai.
- **Atakne par:** 3 hint rungs (`hints`), phir editorial ke 4 kadam ek-ek karke. Editorial dekh kar kiya sawaal 7 din baad
  dobara aata hai (spaced repetition).

### 5d. Har sawaal ka package aur generator ke niyam

`dsa-problem@1`: apni kahani, `constraints_structured`, `statement_rules`; 5 bhasha (c, cpp, java, python, javascript) ke
references; brute; 2+ wrong solutions (overflow, O(n²), off-by-one); test groups (samples, minimal, boundary, edge,
random_small, random_large, anti, output_edge) aur kam se kam L0 15 · L1 20 · L2 30 · L3 40 · L4 50 tests; Java ka TL
~2× (hamare judge par; S9 se 'CF jaisa TL (1×)' bhi dikhe, §16); Java me `Scanner` kabhi nahi. Jahan 2^31 paar ho wahan
ek test jo `int` todta hai; jahan input bada ho wahan ek test jo dheema I/O pakadta hai.

**Starter ki fading ladder (problem authors isi table se starter banate hain):**

| Kahan | Starter me kya | Learner kya likhta hai |
|---|---|---|
| S0-S1 | Sirf `main`; input pehle se named variables me padha hua (`int n; cin >> n; // yahan likho`). Java me FastReader band `In` class (sirf `in.nextInt()` bulao). Isse har test me asli input hota hai (validator ke 20 alag tests) | Logic aur output |
| `reading-input`, `multiple-test-cases` ke apne sawaal | Khaali `main` + `In` dabba | Padhne ki lines bhi (wahi sikhaaya ja raha hai) |
| S2, `functions-basics` se | Function stub + I/O harness | Function ka andar |
| S2, `dohraao-arrays` se | Sirf dhaancha (`main`, `In`) | Input padhne ki lines bhi |
| S3 aur aage | Sirf template (fast I/O, `solve()`) | Sab kuch |
| S4 se | Har chapter me kam se kam ek blank-file sawaal (OA aur Codeforces jaisa) | Template bhi |

**Statement ki bhasha (`text_language`):** S0-S2 `hi-Latn`, English technical shabdon ka glossary box ke saath. S3 me
`reading-cp-statements` ke 4 sawaal `en`; `ladder-800` aur S3 checkpoint `en` + Hinglish glossary toggle. S4-S7: rung A-B
`hi-Latn`, rung C-D `en` (lagbhag aadhe); har dohraao, ladder, checkpoint aur mock `en`. S8-S12: sab `en`. JSON me
`statement_language` field nahi (shape tay); niyam yahi hai.

**Editorial (owner ki haan ke baad; §19):** is track me walkthrough code learner ki chuni bhasha (C++/Java tab) me, Python
sirf `[[code-tabs]]` ke andar. `target_words` (owner ka faisla 11, 3 Dec 2026; editorial Claude likhta hai): har level
`form: long`, L0 3,000 · L1 5,500 · L2 9,500 · L3-L4 11,000, public aur premium dono, dono bhasha; gate 85% se neeche
fail. Lambai gehrai se (EDITORIAL-STYLE §6 ki ginti), bharti se nahi. S0–S5 ke purane editorials `standard` (L0 1,000,
L1 2,500, L2 3,500, L3 5,000) naya roop aane tak live. L0 par validator ki chhoot: ek hi approach `optimal`, heading
`### Seedha tareeka` (brute/better nahi), dry-run visual rehta hai; 800 shabd ki chhoot sirf `standard` par. JSON me
`editorial_target_words` field nahi; niyam yahi hai.

**Rating target (`rating`, 100-point buckets):** S9-S12 ke har chapter me level ke andar sawaal chapter ke `cf_rating`
range par baraabar baante jaate hain (L2 neeche ke buckets, L3 upar); ladders ke buckets tay hain:

| Ladder | Buckets (rating: ginti) |
|---|---|
| `ladder-800` | 800: 20 |
| `ladder-1000-1200` | 1000: 6 · 1100: 12 (L1) · 1200: 12 (L2) |
| `ladder-1200-1400` | 1100: 4 (L1 warm-up) · 1200: 10 · 1300: 12 · 1400: 8 |
| `ladder-1400-1600` | 1400: 10 · 1500: 10 · 1600: 9 · 1800: 3 ⭐ |
| `dp-pattern-recognition` | 1300: 3 · 1400: 4 · 1500: 4 · 1600: 4 · 1700: 3 · 1800: 8 |
| `ladder-1500-1700` | 1500: 10 · 1600: 12 · 1700: 9 · 1800: 4 ⭐ |
| `ladder-1700-1900` | 1700: 8 (L2) · 1800: 14 · 1900: 14 |
| `ladder-1900-2200` | 1900: 12 · 2000: 14 · 2100: 14 · 2200: 10 |
| `mixed-practice-blind-sets` | 1800: 5 · 1900: 6 · 2000: 7 · 2100: 7 · 2200: 6 · 2400: 2 ⭐ |

## 6. Kamzor learner kyun chhodta hai, aur ye design kaise rokta hai

| # | Chhodne ki wajah | Kab | Ilaaj | Kahan |
|---|---|---|---|---|
| 1 | Setup ka dard (compiler, PATH, IDE) | Pehla din | Browser Studio; S0-S2 me kuch install nahi; S3 me ek chapter local setup + debugger par (job aur CP dono ke liye) | `hello-world-in-studio`, `local-setup-and-debugger` |
| 2 | Error message ka darr | S0-S1 | Poora chapter error padhne par (Java exception + stack trace bhi); "fix-the-bug" sawaal | `errors-are-friends` |
| 3 | Khaali page ka darr | S0-S4 | Starter ki fading ladder (§5d): pehle input padha hua, phir function stub, phir khud padhna, S4 se blank file; quiz me Parsons | §5d |
| 4 | "Output sahi hai, phir bhi WA" | S0-S1 | Exact output ka chapter; expected vs tumhara diff | `exact-output-format`, `multiple-test-cases` |
| 5 | Achaanak bada jump | S2→S3, S3→S4, har technique | Rep ladder; S3 me API drills (L0) aur `math-for-complexity`; S4-S7 ke naye chapters me L1 haath garam; module-end dohraao | §5c |
| 6 | Math ka darr | S1-S4, S9 | Math tukdon me, tabhi jab zaroorat ho; bade number S1 me, log/jod ke formule S3 me | `variables-and-data-types`, `math-for-complexity`, `math-with-functions`, `number-theory-basics` |
| 7 | Recursion ki deewar | S2, S5 | Do baar: S2 me call stack ki tasveer (18 sawaal), S5 me leap of faith + recursion tree; dry-run slider | `recursion-intro`, `recursion-tree-and-leap-of-faith` |
| 8 | DP ki deewar | S7 | Ek hi seedhi; 20 sawaal ki drill; har DP parivaar me L1 haath garam; `dohraao-dp-classic`; checkpoint me "state likho" | `dp-introduction`, `dp-from-recursion-drills`, `dohraao-dp-classic`, `dp-pattern-recognition` |
| 9 | Chhupe fail (overflow, TLE, Scanner, ==) | S1, S3, S4 | Overflow S1 me hi; constraints aur fast I/O S3 me; bhasha ke jaal ka poora chapter | `overflow-and-big-numbers`, `constraints-to-algorithm`, `language-pitfalls`, `hashing-pitfalls` |
| 10 | Bhasha ki galti algorithm se badi | S3 | Poori bhasha stage DSA se pehle, side-by-side | S3 |
| 11 | Java wale par zyada bojh | S1-S3 | S1-S2 me FastReader band `In` dabba; S3 me line-by-line kholna | `reading-input`, `fast-io-and-template` |
| 12 | Pointer ki deewar | S5 | Apna chapter, linked list se theek pehle, pointer-tracing drills | `pointers-and-references` |
| 13 | "Topic pata ho to hal, warna nahi" | S3 se | Har stage ke aakhir topic-blind ladder + module-end dohraao | 7 ladders + 15 dohraao |
| 14 | 18 hafte baad checkpoint fail, kahan galti? | S4-S6 | Har bade module ke baad 30 minute ka timed mini-checkpoint (dohraao) | `dohraao-*` |
| 15 | "Aage kya karun?" | Har jagah | Ek hi raasta (next button), galti-diary, hint ki seedhi | `upsolving-and-practice-log` |
| 16 | Doosron se tulna, rating ka darr | S3, S9 | Pehla contest niji aur timed; rated contest learner ki marzi se, S9 se | `first-virtual-contest`, `virtual-contests-and-rating-plan` |
| 17 | Lamba chapter = bore | Har jagah | S0-S2 me 1,800 shabd tak, ek idea; `est_minutes` imaandar | sab |
| 18 | English ki rukaavat | S3 se | English dheere-dheere (§5d): S3 me 60 aam shabd, S4-S7 me aadhe statements English, S8 se poore; English think-aloud ke vaakya | `reading-cp-statements`, `interview-basics-and-mock-rubric` |
| 19 | Bhool jaana | Har jagah | Spiral (§7), dohraao/ladders, revision 1-3-7-21-60-120 din, har stage ki shuruaat me 5 MCQ pichhli stage par | sab |
| 20 | Jo pehle se jaanta hai wo bore | S0-S3 | Placement test = checkpoint; fast lane | §4 |

## 7. Spiral: har bada idea kam se kam teen baar lautta hai

| Idea | Pehli baar | Dobara | Teesri baar | Aage (CP) |
|---|---|---|---|---|
| Loops → arrays | S1 `for-loop`, `loop-tracing-and-off-by-one` | S2 `array-traversal-patterns`, `two-d-arrays` | S4 `prefix-sums`, `two-pointers`, `array-in-place-tricks` | S9 `sweep-line-and-coordinate-compression` |
| Recursion | S2 `recursion-intro` | S5 `recursion-tree-and-leap-of-faith`, backtracking | S6 trees, S7 `dp-introduction` | S10 `tree-dp-and-rerooting` |
| Binary search | S3 `library-algorithms-and-utilities` (lower_bound) | S4 `binary-search-basics`, `binary-search-boundaries` (partition bhi) | S4 `binary-search-on-answer`, S7 `dp-lis` | S9 ternary, S10 `binary-search-and-two-pointers-1800`, S11 parallel BS |
| Hashing | S2 `frequency-arrays` | S3 `hash-sets-and-maps` | S4 `hashing-patterns`, `prefix-sum-with-hashmap`, `string-interview-patterns`, `hashing-pitfalls` | S10 `string-hashing`, S11 tree hashing |
| Sorting → greedy | S3 `sorting-with-comparators` (lambda bhi) | S4 `counting-sort-and-sort-thinking`, `greedy-basics` | S5 merge/quick, `intervals`, `greedy-with-sorting-and-heap` | S9 `greedy-proofs-exchange-argument`, S10 `greedy-and-observations-1800` |
| Math | S1 bade number, `%`, overflow | S2 `math-with-functions`, S3 `math-for-complexity` | S4 `number-theory-basics`, `modular-arithmetic-and-fast-power` | S9 nCr, S10 CRT/phi/Lucas/EV, S11 FFT/Möbius/BSGS |
| Bits | S1 base badalna, S4 `bit-manipulation-basics` | S4 `bitmask-subsets-and-xor-tricks`, S5 subsets | S7 `dp-bitmask-intro`, S9 `binary-trie-xor` | S10 bitmask DP + bitset, S11 SOS |
| Pointers → linked | S2 array function me (reference) | S5 `pointers-and-references`, linked lists | S6 trees | S11 node pools (persistent, treap) |
| Stack/queue/deque | S3 APIs | S5 applications, monotonic stack/deque, amortized | S6 BFS, 0-1 BFS | S10 DP tez karna, S11 CHT |
| Graphs | S6 representation, BFS/DFS, grid | S6 Dijkstra, DSU, MST | S10 LCA, bridges/SCC, MST II | S11 HLD, centroid, flows, block-cut tree |
| DP | S2 Fibonacci ki dheemi recursion | S7 poora DP | S10 bitmask/digit/tree DP, bitset | S11 CHT, D&C, slope trick, SOS |
| Overflow aur precision | S1 `overflow-and-big-numbers` | S3 `language-pitfalls` | S4 mod | S9 `big-integers-and-precision`, S10 hashing/CRT |

S1-S2 me har module ke aakhir ek **dohraao** chapter (7), S3-S7 me bade modules ke baad dohraao + timed mini-checkpoint
(8 aur), har stage ke aakhir ek **ladder** (bina tag, "10 aam galtiyan" ke saath). S8 me unki jagah playbook, hard set aur
mocks.

## 8. Checkpoints, repair path aur mocks

- **Har stage ka checkpoint** (JSON `checkpoint`): hamare original sawaal, timed (S0 ke ilaawa), pass mark saaf.
  **Pass:** agla stage "taiyaar" dikhta hai (padhna kabhi lock nahi). Timed set (§16 #4) launch blocker hai, isliye
  checkpoints shuru se timed.
- **Fail = repair:** platform galat sawaalon ke tag se 2-3 chapters chunta hai aur un chapters ke **learner ke apne bache
  (unsolved) C/D rung sawaal** deta hai (mastery ka niyam ~20% bina hal chhodta hai, wahi repair ka maal) + ek
  editorial-dekha sawaal dobara. Phir **retake set**: ek alag, poora naya set. (CONTENT-FORMAT §10 ke variants har learner ko
  ek hi set dete hain, isliye repair variants par nahi tikta.) Naye sawaal nahi chahiye.
- **Reserved pool:** checkpoint ke sawaal practice me kabhi nahi aate, taaki test taaza rahe. S0-S8 me har stage ke 2 alag
  set (pehla + retake); S9-S12 me pehla set + 50% rolling reserve (contest jaise checkpoints me sawaal baar-baar badalte hain).
  **Totals se alag**, har stage ke `checkpoint` text me likha:

| Stage | Pehla set | Retake / rolling reserve | Kul |
|---|---|---|---|
| S0 | 10 | 10 | 20 |
| S1 | 12 | 12 | 24 |
| S2 | 10 | 10 | 20 |
| S3 | 7 | 7 | 14 |
| S4 | 9 | 9 | 18 |
| S5 | 8 | 8 | 16 |
| S6 | 11 | 11 | 22 |
| S7 | 7 | 7 | 14 |
| S8 | 8 | 8 | 16 |
| S9 | 26 | 13 | 39 |
| S10 | 40 | 20 | 60 |
| S11 | 62 | 31 | 93 |
| S12 | 41 | 21 | 62 |
| **Kul** | **251** | **167** | **418** |

- **Mock interviews** (job raasta zaroori, CP raasta me S4-S7 ke vikalp): S4 #1 (1 easy + 1 medium; rubric S3
  `interview-basics-and-mock-rubric` me sikhaya) · S5 #2 (2 medium, ek me chhota DS design) · S6 #3 (tree + graph) + OA (3
  sawaal, 90 min) · S7 #4 (DP bolkar) · S8: 6 phone screen + 6 onsite + poora loop + machine-coding mock. S2 me 'bolkar
  samjhao' bina grade (sirf feedback).
- **Mocks ki ginti ka faisla:** S8 ke `mock-interviews-phone-screen` aur `mock-interviews-onsite` ke 24 sawaal **practice
  mocks** hain aur totals me hain; sirf S8 checkpoint ka loop reserved pool se aata hai.
- **Rubric (har khaana 1-4):** (1) problem solving: clarify, examples, brute se optimal, complexity; (2) coding: chalne
  wala, saaf, bhasha ka sahi use; (3) communication: sochte hue bolna (English me), trade-offs, hint pakadna; (4) testing:
  dry run, edge cases, apne bug khud pakadna. AI interviewer (Sahayak) transcript se draft score deta hai, learner khud bhi
  score karta hai, farq galti-diary me jaata hai. Mock ke sawaal bina kisi company ke daave ke.

## 9. C++ aur Java: dono first-class

- S0 me learner ek "main" bhasha chunta hai; `how-to-learn-coding` saaf kehta hai: job ke liye dono theek, CF 2000+ aur ICPC
  ke liye C++ behtar. Har code block dono tabs me, uski bhasha default tab; beech me badal sakta hai.
- Har chapter ke JSON me `cpp_notes` aur `java_notes` (dono alag, asli jaal ke saath; machine check karta hai ki dono ek
  jaise na hon); lesson me "C++ aur Java: kya alag hai" section.
- Starters: C++ `ios::sync_with_stdio(false)`, Java me S1-S2 band `In` dabba (FastReader), S3 se poora template; kabhi
  `Scanner` nahi, sahi integer width.
- Do optional pul: S9 `cpp-for-java-learners` (CP wale Java learner ke liye) aur S8 `java-for-cpp-learners` (Java role wale
  C++ learner ke liye).
- S8 me ek-ek deep dive (`cpp-interview-deep-dive`, `java-interview-deep-dive`) language rounds ke liye.

| Baat | C++ | Java | Kahan sikhaya |
|---|---|---|---|
| Bade number likhna | `1e9` double hai, `(int)1e9`; `2'000'000'000` | `1_000_000_000`; `10000000000L` me L | `variables-and-data-types`, `math-for-complexity` |
| Integer seema, overflow | `int`/`long long`; signed overflow UB; `1LL * a * b` | `int`/`long`; chup-chaap wrap; `(long) a * b`, `Math.multiplyExact` | `overflow-and-big-numbers`, `language-pitfalls` |
| `long` ki chaudai | Windows wale judges par `long` 32-bit: hamesha `long long` | `long` hamesha 64-bit | `variables-and-data-types` |
| Input | `cin` + `sync_with_stdio(false)` + `cin.tie(nullptr)` | S1-S2 `In` dabba; S3 se `BufferedReader` + `StringTokenizer` ya byte reader (Scanner nahi) | `reading-input`, `fast-io-and-template`, `constant-factor-and-java-performance` |
| Exceptions | kam (UB chup rehta hai: sanitizers) | `throws IOException`, stack trace, `ArithmeticException`, NPE | `errors-are-friends`, `local-setup-and-debugger` |
| Output | `'\n'`, `endl` nahi | S1 me `println` (T ≤ 10^4); bada output `StringBuilder` / `PrintWriter` + flush | `exact-output-format`, `string-building-and-lines` |
| String tulna aur jodna | `==` theek; `+=` tez, `s = s + c` copy | `equals()` (`==` reference, S1 se hi niyam); loop me `+=` n²: `StringBuilder` | `if-else-basics`, `strings-basics`, `string-building-and-lines` |
| Function me bhejna | value / `&` / `const&` | hamesha value (reference ki copy) | `scope-and-parameter-passing` (arrays ke saath) |
| Lambda | `[](int a, int b){...}`, `[&]` capture | `(a, b) -> ...`, `Comparator` | `sorting-with-comparators` |
| Memory | stack (~8 MB)/heap; bada local array crash | har object heap par, GC | `memory-stack-and-heap` |
| Pointer / reference | `*`, `&`, `->`, nullptr, new/delete, dangling | reference, `null`, NPE, `==` reference | `pointers-and-references` |
| Generics aur boxing | templates, boxing nahi | `Integer` boxing (~4× memory), Integer cache `==` | `generics-templates-and-boxing`, `hashing-pitfalls` |
| Dynamic array | `vector`; `size()` unsigned | `ArrayList<Integer>`; `remove(int)` vs `remove(Object)` | `dynamic-arrays`, `containers-overview` |
| Sorting | `sort` + strict comparator (`<=` = UB) | `Arrays.sort(int[])` quicksort: anti-quicksort tests par O(n²), pehle shuffle; `Collections.sort` stable; `Integer.compare` | `sorting-with-comparators` |
| Hash map | `unordered_map` anti-hash → custom hash (S4) | `HashMap` boxing; internals (0.75, treeify) S8 me | `hash-sets-and-maps`, `hashing-pitfalls`, `java-interview-deep-dive` |
| Ordered set/map | `set`/`map`/`multiset`; `m[key]` padhne se naya key | `TreeSet`/`TreeMap` (multiset = count map); `floorKey` null | `ordered-sets-and-maps` |
| Stack/queue | `stack`, `queue`, `deque` | `ArrayDeque` (`Stack` class nahi; null nahi leta) | `stack-queue-deque-pq-apis` |
| Heap | `priority_queue` MAX default | `PriorityQueue` MIN default; comparator me `b - a` overflow | `stack-queue-deque-pq-apis`, `heap-internals` |
| Recursion depth | Codeforces par stack bada; hamare runner/OA/local par ~8 MB (≈10^5 frames); 10^6 par iterative | default chhota (~10^4): bada-stack `Thread` (har shabd S5 me samjhaya) ya iterative | `recursion-intro`, `recursion-tree-and-leap-of-faith`, `dp-1d` |
| DP array | global ya vector, local array nahi; `memset` sirf 0/-1 | `long[n][m]` har row object; `Arrays.fill` har row par; recursive memo ~10^4 par StackOverflowError | `dp-1d`, `dp-grids`, `dp-knapsack` |
| Order statistics | `__gnu_pbds` tree | built-in nahi: compressed values par Fenwick | `ordered-sets-as-balanced-bst`, `fenwick-tree` |
| Bitset | `bitset<N>` shift, `_Find_first` | `long[]` se khud shift (`BitSet` me shift nahi) | `bitset-optimization` |
| 64-bit se bada | `__int128` (print khud likho), `long double` | `Math.multiplyHigh`, `BigInteger`; `long double` nahi: integer predicates | `big-integers-and-precision` (S9), `geometry-circles-and-half-planes` |
| Constant factor | `reserve`, flat vectors, custom hash | byte reader, primitive collections, `long[]` packing, iterative DFS, flat arrays | `constant-factor-and-java-performance` |
| Interactive | `endl` / `flush` | `flush()` har query ke baad | `interactive-problems-intro` |
| Node wale structures | pointers ya array pool | objects bhaari: `int[]` pools | `trie-basics`, `persistent-segment-tree`, `suffix-automaton` |
| Time limit | base | hamare judge par ~2× (CONTENT-FORMAT §4); Codeforces/ICPC par aksar same TL | `constraints-to-algorithm`, `constant-factor-and-java-performance` |

## 10. Contest skills ka dhaaga (aakhir me dher nahi)

| Skill | Chapter(s) | Stage |
|---|---|---|
| Verdict, statement padhna (English bhi), multiple tests | `hello-world-in-studio`, `multiple-test-cases`, `reading-cp-statements` | S0, S1, S3 |
| Local setup, debugger, sanitizers | `local-setup-and-debugger` | S3 |
| Pehla timed contest (niji) | `first-virtual-contest` | S3 |
| Implementation ki speed | `simulation-and-implementation`, `cf-800-archetypes`, `div2-abc-speed` | S3, S9 |
| Fast I/O aur template | `fast-io-and-template`, `cp-setup-and-templates`, `stress-testing-advanced-and-templates` | S3, S9 |
| Overflow aur precision | `overflow-and-big-numbers`, `language-pitfalls`, `big-integers-and-precision` | S1, S3, S9 |
| Stress testing | `stress-testing`, `stress-testing-advanced-and-templates` | S4, S9 |
| Upsolving aur galti-diary | `upsolving-and-practice-log` | S4 |
| Debugging under time | `debugging-under-time` | S9 |
| Constant factor (khaas kar Java) | `constant-factor-and-java-performance` | S9 |
| Live/virtual contests ka hafte-war plan | `virtual-contests-and-rating-plan` | S9 |
| 1600-1900 ke unlabeled sawaal | `greedy-and-observations-1800`, `constructive-and-math-adhoc-1800`, `binary-search-and-two-pointers-1800` | S10 |
| Contest strategy (kram, penalty, Div 1 vs 2) | `contest-strategy-individual` | S12 |
| Topic-blind practice | `ladder-800`, `ladder-1000-1200`, `ladder-1200-1400`, `ladder-1400-1600`, `dp-pattern-recognition`, `ladder-1500-1700`, `ladder-1700-1900`, `ladder-1900-2200`, `mixed-practice-blind-sets` + dohraao | S3-S12 |
| Interactive protocol | `interactive-problems-intro`, `interactive-problems-advanced` | S9, S11 |
| ICPC team play, notebook, mocks | `icpc-format-and-rules`, `team-roles-and-strategy` (S10), `icpc-notebook`, `icpc-problem-archetypes`, `icpc-mock-regionals` (S12) | S10, S12 |
| Interview me bolna aur test karna | `problem-solving-framework`, `interview-basics-and-mock-rubric`, `coding-interview-process`, `clean-code-and-self-testing`, mocks | S3, S8 |

**Contest ki aadat (andaaza band, vaada nahi):** S3 ke baad 1 timed set / 2 hafte · S4-S6: 1 / hafta, upsolve C tak ·
S7: 1 live + 1 virtual / hafta · S9: 2 virtual + 1 live / hafta, upsolve D tak · S10-S11: wahi + upsolve E tak · S10-S12:
team practice hafte me. Live contests learner ke apne account se bahar ke platform par. **Virtual ka aadha hissa learner ke
apne account par public past contests** (virtual mode; koi naam ya link hum nahi dete, sirf aam salah), **aadha Parikshaa ke
apne original timed sets** (neeche ka kram). Topic-blind, timed volume hi 2000-2200 aur ICPC medal ka asli eendhan hai, isliye
in sets ka budget alag likha hai.

**Contest pool (Parikshaa ke original timed sets, totals aur checkpoint pool se alag; CP bank se aate hain, isliye CP bank
ki shuruaat W5 ke saath milani hogi, §19 #9):**

| Kab | Hafte (14 ghante/hafta) | Kram | Sets × sawaal | Original sawaal |
|---|---|---|---|---|
| S3-S7 (trunk) | ~80 | 1 Parikshaa set / 4 hafte; baaki hafte learner ke apne account par public past contests (virtual) | 20 × 5 | 100 |
| S9 | ~19 | 1 Parikshaa set / 2 hafte; baaki hafte learner ke apne account par public past contests (virtual) | 10 × 6 | 60 |
| S10 | ~40 | 1 Parikshaa set / 3 hafte; baaki hafte learner ke apne account par public past contests (virtual) | 13 × 6 | 78 |
| S11 | ~42 | 1 Parikshaa set / 3 hafte; baaki hafte learner ke apne account par public past contests (virtual) | 14 × 7 | 98 |
| Team (S10-S12) | ~91 | Hafte ki team practice public past ICPC regional sets par; Parikshaa ke apne team sets har ~11 hafte | 8 × 11 | 88 |
| **Kul** | | | | **424** |

Ye sets "virtual-contest set generator" (§16 #14) se bante hain: band ke hisaab se CP bank se sawaal, kram aasaan → mushkil,
topic chhupe. Agar owner budget kam karna chahe to pehle S3-S7 ke sets kam karo (wahan public past contests aur dohraao
bhi hain), S10-S11 ke nahi.

## 11. Interview pattern map (sawaal ke clue → chapter)

Interview me sabse badi skill: label ke bina pattern pehchaanna. Ye table `pattern-recognition-playbook` ka printable
nakshaa bhi hai. "Interview me" column andaaza hai (pattern aam taur par kitna dikhta hai), kisi company ka daava nahi.

| Pattern | Sawaal me kya dikhe (clue) | Chapters | Interview me |
|---|---|---|---|
| Two pointers | sorted array, jodi/triplet, in-place hatana, do sequences | `two-pointers`, `meet-in-the-middle` | bahut |
| In-place index tricks | values 1..n, "O(1) extra space", missing/duplicate, teen rang, majority | `array-in-place-tricks` | zyada |
| Sliding window | lagataar subarray/substring, "sabse lamba/chhota jisme shart", window k | `sliding-window-fixed`, `sliding-window-variable`, `monotonic-deque` | bahut |
| Prefix sum (+ hash map) | range ka jod, "subarray jod = k", negative numbers | `prefix-sums`, `prefix-2d-and-difference-arrays`, `prefix-sum-with-hashmap` | bahut |
| Hashing | "pehle dekha?", frequency, O(1) lookup, grouping, slope key | `hash-sets-and-maps`, `hashing-patterns`, `hash-set-tricks` | bahut |
| String patterns | anagram groups, encode/decode, parsing, palindromic substring | `string-patterns`, `string-interview-patterns` | bahut |
| Binary search (array + jawab) | sorted, rotated, "sabse bade ko kam karo", monotonic shart | `binary-search-basics`, `binary-search-boundaries`, `binary-search-on-answer` | bahut |
| Partition binary search | do sorted arrays ka median / k-th, log(min(n, m)) | `binary-search-boundaries` | beech ka |
| Monotonic stack / deque | next greater/smaller, span, window max/min | `monotonic-stack`, `monotonic-deque` | zyada |
| Heap / top-k | k-th, top-k, k lists jodna, running median, scheduling | `priority-queue-patterns`, `heap-internals`, `greedy-with-sorting-and-heap` | bahut |
| Intervals / sweep | start-end, overlap, kamre, calendar | `intervals`, `sweep-line-and-coordinate-compression` | zyada |
| Linked list pointers | in-place list, cycle, beech ka node, k-group | `pointers-and-references`, `linked-list-fast-slow`, `linked-list-reversal`, `doubly-and-circular-lists` | zyada |
| Backtracking | "saare tareeke chhaapo", n ≤ 15-20, board/grid | `subsets-and-subsequences`, `permutations-and-combinations`, `backtracking-with-pruning` | zyada |
| Tree recursion / BST | subtree se jawab, path, views, BST ki shart, iterator | `tree-recursion-patterns`, `level-order-and-views`, `tree-paths-and-lca`, `bst-basics` | bahut |
| BFS / DFS / grid | grid, connections, sabse kam kadam, regions, shabd badalna | `bfs-and-dfs`, `grid-graphs`, `bfs-shortest-paths-and-states` | bahut |
| Topological sort / Euler | prerequisites, kram; "har ticket ek baar" | `topological-sort` | zyada |
| Weighted shortest path | kharch/weight wale raaste, k stops, inequalities | `dijkstra`, `bellman-ford-floyd-warshall` | beech ka |
| Union-find | groups jodna, connectivity, faltu edge, agla khaali | `disjoint-set-union`, `minimum-spanning-tree` | zyada |
| Critical edges | "kaunsa link toota to network bata", naazuk node | `bridges-and-articulation-points` (job elective) | beech ka |
| Trie | prefix, dictionary, autocomplete | `trie-basics`, `design-ordered-and-composite-structures` | beech ka |
| DP families | "kitne tareeke", min/max, choices, do strings, do khiladi | `dp-introduction` se `dp-pattern-recognition` tak (S7) | bahut |
| Greedy | local choice, sort + chuno, deadlines | `greedy-basics`, `greedy-with-sorting-and-heap` | zyada |
| Bits | XOR, unique, n ≤ 20 subsets, Gray code | `bit-manipulation-basics`, `bitmask-subsets-and-xor-tricks`, `dp-bitmask-intro` | beech ka |
| Design DS | "class banao", O(1) operations, stream, leaderboard, booking | `design-lru-cache`, `design-lfu-and-time-based`, `design-iterators-and-streams`, `design-randomized-and-counters`, `design-ordered-and-composite-structures`, `design-from-scratch` | bahut |
| Randomized / sampling | shuffle, stream se k random, weight ke hisaab se chuno | `randomized-and-math-for-interviews` | beech ka |
| Interview maths | string me bade numbers, pow, integer sqrt | `randomized-and-math-for-interviews`, `math-with-functions` | beech ka |
| Matrix | spiral, rotate, sorted matrix | `matrix-patterns` | beech ka |
| Range queries (hard rounds) | updates ke saath range sum/min, inversions | `fenwick-tree`, `segment-tree-basics` | kam |
| String matching (hard rounds) | pattern khojna, period, palindrome | `string-hashing`, `kmp-and-z-function`, `manacher-and-palindromes` | kam |

## 12. ICPC team ka plan

1. **Team kab:** S9 ka checkpoint paas (CF ~1600), taaki S10 ke checkpoint ka team mini-mock ho sake. Teen log, rating me
   200 ke andar, ek hi college (ICPC ke niyam, official site par jaancho). Format aur roles S10 ke module `s10-icpc-team` me.
   Platform par team profile aur saath ka scoreboard (§16).
2. **Hafta (S10 se S12):** 2 individual virtual + 1 team practice (S10 me 3 ghante, S11-S12 me poore 5 ghante, ek
   computer) + 1 saath baith kar upsolve + notebook me jo naya bana uska test. Zyadatar hafte team practice public past
   regional sets par; Parikshaa ke apne team sets §10 ke contest pool se.
3. **Roles:** reader (saare sawaal padh kar mushkil ka andaaza), coder (keyboard), thinker (agla sawaal paper par). Har mock
   ke baad roles ghumao; maths/geometry, DS/graphs, strings/DP me baantna.
4. **Ek computer ka niyam:** computer par sirf wo jiska code paper par taiyaar ho; debugging print nikaal kar paper par;
   15 minute se zyada atka to computer doosre ko.
5. **Scoreboard padhna:** jo sawaal doosri teams ne jaldi kiya wo aasan hai; aakhri ghante me ek sawaal chuno aur teeno us par.
6. **Notebook (`icpc-notebook`):** 25 page, sirf apna aur tested code. Chapter ke andar **snippet → chapter nakshaa** hai: har
   snippet uske sikhane wale chapter se juda (DSU → `disjoint-set-union`/`weighted-and-parity-dsu`; segment tree + lazy →
   `segment-tree-lazy-propagation`; persistent → `persistent-segment-tree`; Dijkstra; Dinic → `max-flow-and-min-cut`; MCMF +
   Hungarian → `min-cost-flow-and-assignment`; Hopcroft-Karp → `bipartite-matching-hall-and-konig`; SCC/2-SAT; block-cut tree;
   LCA; HLD; centroid; virtual tree; KMP/Z/hashing; suffix array; Aho-Corasick; suffix automaton; NTT; Miller-Rabin + Pollard;
   CRT; Lucas; BSGS; Lagrange interpolation; Gauss + matrix-tree; FWHT → `sos-dp`; matrix power; geometry: convex hull, line,
   circle, half-plane, minimum enclosing circle → `geometry-circles-and-half-planes`). Alag hissa **black-box snippets** (bina
   chapter ke, sirf usage + test): blossom matching, simplex, Berlekamp-Massey, har ek par 1 L3 usage sawaal. C++ me
   zyadatar; Java me BigInteger/BigDecimal. `icpc-notebook` ke prereqs me S11 ke saare ICPC-pehle chapters hain.
7. **Mocks:** S10 checkpoint me mini-mock (10 sawaal), S11 checkpoint me regional mock (12), S12 me `icpc-mock-regionals`
   ke 3 poore mocks + final. Har mock ke baad post-mortem: kis sawaal par kitna samay, kaunsa WA kyun, roles ne kaam kiya ya nahi.
8. **Bhasha:** team ki ek primary bhasha (aksar C++), taaki koi bhi kisi ka code padh sake; Java wala member apne template ke
   saath (aur S9 ka `cpp-for-java-learners` pul).

## 13. Purane catalog (CONTENT-CATALOG §2) se mapping

| Purana course | Purani ginti (L / P / H) | Is curriculum me | Kya badla |
|---|---|---|---|
| **A2** Programming basics ("ek bhasha chuno") | 60 / 150 / 30 | S0-S2 (45 chapters, 630 sawaal, ~225 ghante) + S3 ka bhasha wala hissa | Ek bhasha nahi, C++ aur Java dono saath; har idea par 10-20 L0 reps; 7 dohraao chapters; S0 me error aur output ke apne chapters |
| **B1** DSA A2Z (18 step) | 120 / 520 / 200 | S3-S7 (114 chapters, 1,581 sawaal) + S8 ka design-DS | Interview patterns ke apne chapters; dohraao + ladders; checkpoints me mocks |
| **B2** CP: Starter → Specialist | 70 / 800 / 150 | S3 ka pehla-contest module, S4 contest skills, S9 | Contest skills trunk me S3 se shuru; CP alag course nahi |
| **B3** CP: Expert | 50 / 600 / 150 | S10-S12 (79 chapters, 994 sawaal) | Lakshya 2000-2200 aur ICPC; L4 sirf stretch; core / ICPC-pehle priority; ICPC team plan |
| **B4** CP math | 60 / 300 / 60 | S1-S3 (bade number, %, prime, gcd, log/jod), S4 (sieve, mod, fast power), S9 (nCr, SPF, big numbers), S10 (CRT, phi, Lucas, IE, EV, Grundy, matrix), S11 (FFT, Möbius, BSGS, counting III, Gauss/XOR basis, Miller-Rabin) | Alag course nahi; jis band me sawaal aane lagte hain, wahin |
| **A3** Problem solving (Polya) | 25 / 50 / 10 | `problem-solving-framework`, `interview-basics-and-mock-rubric`, `coding-interview-process`, har editorial ke 4 kadam | Alag course ki jagah track ke andar |
| **D2/D3** C++ / Java (DSA wala hissa) | - | S3 + S8 deep dives + do optional pul | Sirf DSA aur interview jitna; poora language course alag rehta hai |

**LEARN-V2 §3a se jod (imaandari se):** is track me L0 ke 625 sawaal hain, jabki LEARN-V2 me Basics 500 hai
(launch Basics 200; yahan launch me hi 597 L0). To "Basics 500 me fit" bucket-war sach nahi; 125 L0 upar hain.
Do raaste (owner ka faisla, PREP-TRACKER "Faisle" me likhna, §19 #13): (a) LEARN-V2 §3a me Basics 650 aur launch Basics ≥ 600,
ya (b) upar wale L0 interview bank ke Easy hisse se ginna. L1-L2 A2Z + interview bank ka hissa; S9-S12 ke L3-L4 CP bank (2,000)
ka hissa. Kul 3,617 sawaal LEARN-V2 ke 5,500 (5,000 + Basics 500) ke andar hain, par CP bank aur Basics ki seema
ke paas; contest pool (~424) aur checkpoint pool (418) bhi isi CP bank / interview bank se aate hain.

## 14. Stage-war poora kram (har chapter)

Har chapter ek `lesson@1` (padhna + worked examples + quiz + dry-run visual) aur uske baad uska practice set
(`dsa-problem@1`). Column: **L0-L4** = sawaal har level par; **CF** = andaaza rating (warm-up aur stretch rungs samet);
**Int** = interview me kitna aata hai (H/M/L/–); **ICPC** = ICPC me seedha kaam aata hai (✓). S11 me "ICPC-pehle" aur
"stretch" tag §4 ki priority batate hain. Prereqs, objectives, sections aur C++/Java notes JSON me har chapter ke saath hain.
Module ke naam ke saath bracket me uska band (chapters ke `cf_rating` se nikla).

### S0. Shuruaat: zero se pehla program

**Target:** Koi rating nahi · absolute beginner (L0) · **Chapters:** 5 · **Sawaal:** 32 (32 / 0 / 0 / 0 / 0) · **Shabd:** 8,300 · **MCQ:** 34 · **Andaazan samay:** ~13 ghante (14 ghante/hafta par ~1 hafte)

**Stage ke baad learner:** Learner Studio me C++ ya Java ka chhota program likh kar chala leta hai (starter me input pehle se padha hua), output bilkul exact format me chhapta hai, aur compile error, runtime error aur wrong answer padh kar khud theek kar leta hai.

**Module `s0-welcome`: Seekhna kaise hai** (rating nahi). Learner ko poora raasta, roz ka tareeka, C++ ya Java ka chunaav aur 'program kya hai' saaf ho jaata hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Coding kaise seekhein: roz thoda, galti se seekho, C++ ya Java chuno (`how-to-learn-coding`) | 0 | 0 | 0 | 0 | 0 | **0** | - | L |  |
| 2 | Program kya hota hai: algorithm, compiler, JVM aur judge (`what-is-a-program`) | 0 | 0 | 0 | 0 | 0 | **0** | - | L |  |

**Module `s0-first-program`: Pehla program aur pehli galtiyan** (rating nahi). Learner print kar leta hai, verdict samajhta hai aur error se nahi darta.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 3 | Studio me pehla program: Hello (`hello-world-in-studio`) | 12 | 0 | 0 | 0 | 0 | **12** | - | L |  |
| 4 | Error se dosti: compile error, runtime error, wrong answer (`errors-are-friends`) | 10 | 0 | 0 | 0 | 0 | **10** | - | M |  |
| 5 | Output ka niyam: space, newline, bilkul wahi (`exact-output-format`) | 10 | 0 | 0 | 0 | 0 | **10** | - | L |  |

**Checkpoint S0:** S0 test: 10 chhote L0 sawaal (print, output format, fix-the-bug; input starter me pehle se padha hua), bina time limit, apni chuni bhasha me + 10 MCQ (output batao). Pass: 8/10. Repair: tagged chapters ke apne bache (unsolved) C/D rung sawaal + ek editorial-dekha sawaal dobara, phir retake set (agle din). Pool: pehla set 10 + retake set 10 (totals se alag).


### S1. Neev 1: variables, input, faisle aur loops

**Target:** L0 Basics · service-company coding round ka pehla sawaal · **Chapters:** 19 · **Sawaal:** 285 (268 / 17 / 0 / 0 / 0) · **Shabd:** 32,100 · **MCQ:** 136 · **Andaazan samay:** ~97 ghante (14 ghante/hafta par ~7 hafte)

**Stage ke baad learner:** Learner input padh kar sahi type me hisaab lagata hai (overflow se bach kar), if-else se faisle aur loops se dohraav wale programs (digits, series, patterns, T test cases) bina madad likhta hai, aur trace table se apni galti dhoondhta hai.

**Module `s1-variables-io`: Data rakhna, padhna, hisaab lagana** (CF 800). Learner sahi type chun kar input padhta hai aur integer hisaab (/, %, overflow) bina galti karta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 6 | Variables aur data types: data ka dabba (`variables-and-data-types`) | 14 | 0 | 0 | 0 | 0 | **14** | - | M |  |
| 7 | Input padhna: number aur shabd lena (`reading-input`) | 14 | 0 | 0 | 0 | 0 | **14** | - | M |  |
| 8 | Hisaab: +, -, *, /, % aur kram (`arithmetic-operators`) | 16 | 0 | 0 | 0 | 0 | **16** | - | M |  |
| 9 | Number kitna bada: overflow aur sahi type (`overflow-and-big-numbers`) | 12 | 2 | 0 | 0 | 0 | **14** | 800 | H | ✓ |
| 10 | Type badalna aur math ke auzaar (`casting-and-math-functions`) | 12 | 0 | 0 | 0 | 0 | **12** | - | M |  |
| 11 | Dohraao 1: variables, input, hisaab (`dohraao-variables-io`) | 12 | 2 | 0 | 0 | 0 | **14** | - | M |  |

**Module `s1-decisions`: Faisle lena: if-else** (rating nahi). Learner kai shartein sahi kram me likhta hai aur = / == jaisi galti pakadta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 12 | if-else: agar ye, to wo (`if-else-basics`) | 18 | 0 | 0 | 0 | 0 | **18** | - | M |  |
| 13 | Kai shartein: &&, ||, ! (`logical-operators`) | 14 | 0 | 0 | 0 | 0 | **14** | - | M |  |
| 14 | else-if ki seedhi, switch aur ternary (`else-if-and-switch`) | 12 | 0 | 0 | 0 | 0 | **12** | - | M |  |
| 15 | Dohraao 2: faisle (`dohraao-decisions`) | 12 | 3 | 0 | 0 | 0 | **15** | - | M |  |

**Module `s1-loops`: Baar-baar karna: loops** (CF 800). Learner while/for/nested loops likhta hai, unhe trace table se haath se chalata hai, digits aur base badalne ke sawaal karta hai, aur T test cases wala input sambhalta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 16 | while loop: jab tak shart sach (`while-loop`) | 16 | 0 | 0 | 0 | 0 | **16** | - | M |  |
| 17 | for loop: ginti wala loop (`for-loop`) | 16 | 0 | 0 | 0 | 0 | **16** | - | M |  |
| 18 | Loop ko haath se chalao: trace table, off-by-one aur debug print (`loop-tracing-and-off-by-one`) | 10 | 2 | 0 | 0 | 0 | **12** | - | H |  |
| 19 | Digits ka khel: ulta, jod, palindrome (`digit-problems`) | 18 | 2 | 0 | 0 | 0 | **20** | 800 | M |  |
| 20 | break, continue aur do-while (`break-continue-do-while`) | 12 | 0 | 0 | 0 | 0 | **12** | - | M |  |
| 21 | Loop ke andar loop (`nested-loops`) | 18 | 0 | 0 | 0 | 0 | **18** | - | M |  |
| 22 | Patterns: star, number aur pyramid (`pattern-printing`) | 20 | 0 | 0 | 0 | 0 | **20** | - | M |  |
| 23 | T test cases: contest wala input (`multiple-test-cases`) | 10 | 2 | 0 | 0 | 0 | **12** | 800 | M | ✓ |
| 24 | Dohraao 3: loops ka mahaabhyaas (`dohraao-loops`) | 12 | 4 | 0 | 0 | 0 | **16** | - | M |  |

**Checkpoint S1:** 12 L0 sawaal, 90 minute, timed (pass 9/12) + 15 MCQ (output batao, trace table bharo). Repair: tagged chapters ke apne bache (unsolved) C/D rung sawaal + ek editorial-dekha sawaal dobara, phir retake set (3 din baad). Pool: 12 + 12.


### S2. Neev 2: functions, arrays, strings aur recursion ka pehla swaad

**Target:** L0-L1 · CF 800 · service-company coding round · **Chapters:** 21 · **Sawaal:** 313 (246 / 67 / 0 / 0 / 0) · **Shabd:** 35,900 · **MCQ:** 150 · **Andaazan samay:** ~115 ghante (14 ghante/hafta par ~8 hafte)

**Stage ke baad learner:** Learner code ko functions me todta hai, 1D/2D arrays aur strings par aam pattern (jod, max, ginti, ulta, frequency, palindrome) likhta hai, array ko function me bhej kar reference samajhta hai, chhota record type banata hai, kahani wale sawaal ko code me badalta hai, input padhne ki lines khud likhta hai, aur saadi recursion ko call stack ke saath samajhta hai.

**Module `s2-functions`: Functions: apna auzaar banao** (CF 800). Learner functions (parameters, return, void) se code ko saaf hisson me todta hai, T cases ko solve() me daalta hai aur prime/gcd jaise pehle algorithm likhta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 25 | Functions: apna auzaar banao (`functions-basics`) | 14 | 0 | 0 | 0 | 0 | **14** | 800 | M |  |
| 26 | Pehle algorithm: prime, gcd, factorial (`math-with-functions`) | 12 | 4 | 0 | 0 | 0 | **16** | 800 | H | ✓ |
| 27 | Dohraao 4: functions (`dohraao-functions`) | 10 | 3 | 0 | 0 | 0 | **13** | 800 | H |  |

**Module `s2-arrays`: Arrays: ek naam, bahut saare dabbe** (CF 800-900). Learner 1D/2D arrays aur vector/ArrayList par traversal, badlaav aur ginti ke pattern likhta hai, array ko function me bhej kar scope aur reference samajhta hai, aur chhota record type (struct/class) banata hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 28 | Arrays: ek naam, bahut saare dabbe (`arrays-intro`) | 16 | 0 | 0 | 0 | 0 | **16** | 800 | H |  |
| 29 | Scope, pass by value aur reference (`scope-and-parameter-passing`) | 10 | 2 | 0 | 0 | 0 | **12** | 800 | H |  |
| 30 | Apna data type: struct aur class (minimum) (`structs-and-classes-basics`) | 8 | 2 | 0 | 0 | 0 | **10** | 800 | M |  |
| 31 | Array par chalna: jod, max, ginti, khoj (`array-traversal-patterns`) | 16 | 3 | 0 | 0 | 0 | **19** | 800 | H | ✓ |
| 32 | Array badalna: ulta, ghumaana, hataana (`array-modification`) | 12 | 4 | 0 | 0 | 0 | **16** | 800 | H |  |
| 33 | Ginti ka array: kaun kitni baar (`frequency-arrays`) | 12 | 4 | 0 | 0 | 0 | **16** | 800-900 | H | ✓ |
| 34 | 2D arrays: grid aur matrix (`two-d-arrays`) | 12 | 4 | 0 | 0 | 0 | **16** | 800 | H | ✓ |
| 35 | Badhne wale arrays: vector aur ArrayList (`dynamic-arrays`) | 10 | 2 | 0 | 0 | 0 | **12** | 800 | H | ✓ |
| 36 | Kahani se code: word problems ko todna (`story-to-code`) | 10 | 4 | 0 | 0 | 0 | **14** | 800 | H | ✓ |
| 37 | Dohraao 5: arrays (`dohraao-arrays`) | 10 | 5 | 0 | 0 | 0 | **15** | 800 | H |  |

**Module `s2-strings`: Strings aur characters** (CF 800-1000). Learner characters ko numbers ki tarah samajhta hai, strings par ginti/palindrome/anagram likhta hai aur string ko tez banata hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 38 | Characters: har akshar ek number (`characters-and-ascii`) | 14 | 0 | 0 | 0 | 0 | **14** | 800 | M |  |
| 39 | Strings: shabdon ke saath kaam (`strings-basics`) | 14 | 2 | 0 | 0 | 0 | **16** | 800 | H | ✓ |
| 40 | String ke aam pattern: palindrome, anagram, words (`string-patterns`) | 12 | 5 | 0 | 0 | 0 | **17** | 800-1000 | H | ✓ |
| 41 | String tez banana: StringBuilder, line padhna, split (`string-building-and-lines`) | 8 | 4 | 0 | 0 | 0 | **12** | 800 | H | ✓ |
| 42 | Dohraao 6: strings (`dohraao-strings`) | 10 | 5 | 0 | 0 | 0 | **15** | 800 | H |  |

**Module `s2-recursion-intro`: Recursion ka pehla swaad aur neev ka dohraao** (CF 800-900). Learner base case aur call stack samajh kar chhoti recursion likhta hai; poori neev ka dohraao karta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 43 | Recursion: function jo khud ko bulaye (`recursion-intro`) | 16 | 2 | 0 | 0 | 0 | **18** | 800 | H |  |
| 44 | Recursion arrays aur strings par (`recursion-arrays-strings`) | 10 | 4 | 0 | 0 | 0 | **14** | 800 | H |  |
| 45 | Mahadohraao: neev pakki (`dohraao-foundations`) | 10 | 8 | 0 | 0 | 0 | **18** | 800-900 | H |  |

**Checkpoint S2:** Pehla mini-contest: 8 sawaal (6 L0 + 2 L1, CF 800 tak), 2 ghante, pass 6/8 + 'bolkar samjhao': ek hal 5 minute me samjhana (grade nahi, sirf feedback; rubric S3 me sikhaya jaata hai). Repair: tagged chapters ke apne bache (unsolved) C/D rung sawaal + ek editorial-dekha sawaal dobara, phir retake set. Pool: 10 + 10.


### S3. Bhasha ki taaqat: complexity, STL/Collections aur pehla contest

**Target:** CF 800-1000 · interview warm-up · OA ke liye bhasha taiyaar · **Chapters:** 23 · **Sawaal:** 290 (51 / 213 / 26 / 0 / 0) · **Shabd:** 45,550 · **MCQ:** 169 · **Andaazan samay:** ~147 ghante (14 ghante/hafta par ~11 hafte)

**Stage ke baad learner:** Learner complexity ka maths (log, 2^k, jod ke formule) jaanta hai aur code dekh kar Big-O aur constraints se zaroori complexity batata hai; stack/heap aur MB ginta hai; DSA ke liye apni classes banata hai; C++ STL ya Java Collections ka sahi container chunta hai (vector/ArrayList, hash, set/TreeSet, map, stack/queue/PQ, lambda comparator); apne computer par setup, debugger aur sanitizers chalata hai; fast I/O template aur bhasha ke jaal jaanta hai; interview rubric aur OA ka format samajhta hai; CF 800 ke 70%+ sawaal khud karta hai aur pehla timed contest de chuka hai.

**Module `s3-complexity`: Kitna tez, kitni memory: complexity** (CF 800-1100). Learner complexity ka maths (2^k, log, jod ke formule) jaanta hai, code dekh kar time aur space complexity batata hai, constraints se algorithm ka size tay karta hai aur memory MB me ginta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 46 | Complexity ka maths: 2^k, log, jod ke formule aur growth table (`math-for-complexity`) | 6 | 4 | 0 | 0 | 0 | **10** | - | M | ✓ |
| 47 | Time complexity aur Big-O (`time-complexity-big-o`) | 4 | 6 | 0 | 0 | 0 | **10** | 800-1100 | H | ✓ |
| 48 | Constraints se algorithm chuno (10^8 ka niyam) (`constraints-to-algorithm`) | 2 | 8 | 0 | 0 | 0 | **10** | 800-1100 | H | ✓ |
| 49 | Memory: stack, heap aur kitni MB (`memory-stack-and-heap`) | 4 | 4 | 0 | 0 | 0 | **8** | - | H | ✓ |

**Module `s3-oop-generics`: Apna data type: class, object aur generics** (CF 800-1100). Learner DSA ke liye apni classes banata hai, objects ko tulna sikhata hai aur generics/templates aur boxing ka kharch jaanta hai; OOP ke chaar stambh S8 me.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 50 | Class aur object: DSA jitna (Node, Edge, Point, tulna) (`classes-and-objects-for-dsa`) | 4 | 6 | 0 | 0 | 0 | **10** | 800-1100 | H |  |
| 51 | Templates (C++), Generics aur wrapper classes (Java) (`generics-templates-and-boxing`) | 2 | 4 | 0 | 0 | 0 | **6** | - | M | ✓ |

**Module `s3-containers`: STL aur Collections: taiyar auzaar** (CF 800-1300). Learner hash, ordered, sequence aur PQ containers ke operations (pehle L0 API drills se) aur lambda comparator ke saath library algorithm chunta hai, unki complexity batata hai aur timed dohraao deta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 52 | Containers ka nakshaa: vector andar se, deque, pair aur record (`containers-overview`) | 6 | 10 | 0 | 0 | 0 | **16** | 800-1100 | H | ✓ |
| 53 | Library se sorting: comparator, kai keys, stable sort (`sorting-with-comparators`) | 4 | 14 | 2 | 0 | 0 | **20** | 800-1200 | H | ✓ |
| 54 | Hash set/map: unordered_map, HashMap aur hashing andar se (`hash-sets-and-maps`) | 4 | 9 | 4 | 0 | 0 | **17** | 900-1300 | H | ✓ |
| 55 | Ordered set/map: std::set/map aur TreeSet/TreeMap (`ordered-sets-and-maps`) | 4 | 9 | 4 | 0 | 0 | **17** | 900-1300 | H | ✓ |
| 56 | stack, queue, deque, priority_queue vs ArrayDeque, PriorityQueue (API) (`stack-queue-deque-pq-apis`) | 4 | 7 | 0 | 0 | 0 | **11** | 900-1200 | H | ✓ |
| 57 | STL algorithms aur Java utilities: lower_bound se next_permutation tak (`library-algorithms-and-utilities`) | 3 | 8 | 2 | 0 | 0 | **13** | 900-1300 | H | ✓ |
| 58 | Dohraao: STL aur Collections (timed mini-checkpoint) (`dohraao-containers`) | 0 | 12 | 0 | 0 | 0 | **12** | 800-1100 | H | ✓ |

**Module `s3-io-pitfalls`: Tez I/O aur bhasha ke jaal** (CF 800-1300). Learner apne computer par compiler, editor, debugger aur sanitizers chalata hai, apna fast I/O template (Java FastReader line-by-line) rakhta hai aur C++/Java ke chhupe jaal (overflow, unsigned, ==, boxing, negative mod, float) pehchaanta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 59 | Apne computer par setup aur debugger: breakpoint, step, sanitizers (`local-setup-and-debugger`) | 0 | 4 | 2 | 0 | 0 | **6** | 800-1200 | M | ✓ |
| 60 | Fast I/O aur apna template (`fast-io-and-template`) | 0 | 6 | 2 | 0 | 0 | **8** | 800-1200 | L | ✓ |
| 61 | Bhasha ke jaal: overflow, unsigned, ==, iterator, negative mod, float (`language-pitfalls`) | 0 | 8 | 4 | 0 | 0 | **12** | 900-1300 | M | ✓ |

**Module `s3-first-contest`: Socho, padho aur pehla contest** (CF 800-1200). Learner Polya ke 4 kadam se sochta hai, interview rubric, clarify checklist aur OA ka format jaanta hai, English statement samet lamba statement bina chook ke code me badalta hai, CF 800 ke aam roop pehchaanta hai aur pehla timed contest de kar upsolve karta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 62 | Problem kaise hal karein: Polya ke 4 kadam (interview aur contest) (`problem-solving-framework`) | 4 | 10 | 0 | 0 | 0 | **14** | 800-1100 | H | ✓ |
| 63 | Interview ki neev: rubric, clarify checklist, think-aloud aur OA ka format (`interview-basics-and-mock-rubric`) | 0 | 4 | 0 | 0 | 0 | **4** | 800-1100 | H |  |
| 64 | Competitive programming ka statement padhna (`reading-cp-statements`) | 0 | 12 | 0 | 0 | 0 | **12** | 800-1000 | L | ✓ |
| 65 | Simulation aur implementation: jo kaha, wahi karo (`simulation-and-implementation`) | 0 | 18 | 4 | 0 | 0 | **22** | 800-1200 | M | ✓ |
| 66 | 800 ke aam roop: parity, min/max, ginti, chhoti construction (`cf-800-archetypes`) | 0 | 20 | 0 | 0 | 0 | **20** | 800 | L | ✓ |
| 67 | Pehla timed contest: plan, samay aur upsolve (`first-virtual-contest`) | 0 | 10 | 2 | 0 | 0 | **12** | 800-1200 | L | ✓ |
| 68 | Ladder 800: bina topic bataye mixed practice + S3 ka dohraao (`ladder-800`) | 0 | 20 | 0 | 0 | 0 | **20** | 800 | M | ✓ |

**Checkpoint S3:** Bhasha ka driving test: 7 sawaal (CF 800-1000, English statement + glossary toggle), 2 ghante, pass 5/7 + 20 MCQ (complexity batao, sahi container chuno, output batao). Optional: ek hal doosri bhasha me translate karo (interview bonus). Repair: tagged chapters ke apne bache (unsolved) C/D rung sawaal + ek editorial-dekha sawaal dobara, phir retake set. Pool: 7 + 7.


### S4. DSA 1: array techniques, hashing, binary search, bits aur maths

**Target:** CF 1000-1300 · interview easy-medium · **Chapters:** 29 · **Sawaal:** 446 (10 / 200 / 217 / 19 / 0) · **Shabd:** 60,800 · **MCQ:** 198 · **Andaazan samay:** ~306 ghante (14 ghante/hafta par ~22 hafte)

**Stage ke baad learner:** Learner prefix sums, two pointers, in-place array tricks, sliding window, Kadane, hashing (prefix + hash map aur string patterns bhi), sorting ki soch, binary search (array, partition aur jawab par), sort + greedy, bits aur basic number theory se CF 1000-1300 aur interview easy-medium sawaal hal karta hai, aur stress test se apni galti khud pakadta hai.

**Module `s4-array-techniques`: Arrays ki techniques** (CF 1000-1800). Learner subarray aur range ke sawaal O(n²) se O(n) ya O(1) per query me laata hai, in-place index tricks (O(1) space) lagata hai aur timed dohraao deta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 69 | Prefix sums: range ka jod O(1) me (`prefix-sums`) | 0 | 12 | 4 | 0 | 0 | **16** | 1000-1300 | H | ✓ |
| 70 | 2D prefix sum aur difference array (range update) (`prefix-2d-and-difference-arrays`) | 0 | 8 | 6 | 0 | 0 | **14** | 1100-1500 | M | ✓ |
| 71 | Subarray ke sawaal: Kadane aur maximum sum (`subarrays-and-kadane`) | 0 | 6 | 8 | 0 | 0 | **14** | 1000-1400 | H | ✓ |
| 72 | Two pointers: do ungliyon se O(n) (`two-pointers`) | 0 | 10 | 10 | 2 | 0 | **22** | 1000-1800 | H | ✓ |
| 73 | In-place array tricks: index hi hash, marking, teen rang, majority vote (`array-in-place-tricks`) | 0 | 6 | 8 | 0 | 0 | **14** | 1100-1600 | H |  |
| 74 | Sliding window (fixed size k) (`sliding-window-fixed`) | 0 | 8 | 6 | 0 | 0 | **14** | 1000-1300 | H | ✓ |
| 75 | Sliding window (variable size): sabse lamba aur sabse chhota (`sliding-window-variable`) | 0 | 8 | 12 | 2 | 0 | **22** | 1200-1600 | H | ✓ |
| 76 | Matrix patterns: spiral, rotate, sorted matrix me khoj, in-place marking (`matrix-patterns`) | 0 | 8 | 6 | 0 | 0 | **14** | 1000-1400 | H |  |
| 77 | Dohraao: array techniques (timed mini-checkpoint) (`dohraao-array-techniques`) | 0 | 4 | 8 | 0 | 0 | **12** | 1000-1500 | H | ✓ |

**Module `s4-hashing`: Hashing ke patterns** (CF 1000-1700). Learner hash map/set se O(1) lookup, ginti, grouping, prefix + hash aur strings ke interview patterns (anagram groups, parsing, encode/decode) hal karta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 78 | Hashing patterns: complement, frequency, jodi ginna, grouping (`hashing-patterns`) | 0 | 10 | 6 | 0 | 0 | **16** | 1000-1400 | H | ✓ |
| 79 | Prefix sum + hash map: subarray jod = k (`prefix-sum-with-hashmap`) | 0 | 3 | 10 | 2 | 0 | **15** | 1300-1700 | H | ✓ |
| 80 | Set ke tricks: lagataar runs, visited states, window + set (`hash-set-tricks`) | 0 | 4 | 9 | 0 | 0 | **13** | 1100-1500 | H | ✓ |
| 81 | Strings ke interview patterns: anagram groups, encode/decode, parsing, beech se phailao (`string-interview-patterns`) | 0 | 4 | 10 | 2 | 0 | **16** | 1100-1600 | H |  |

**Module `s4-sorting-search`: Sorting ki soch, binary search aur greedy ki neev** (CF 800-1800). Learner saade sorts (radix/bucket bhi) khud likhta hai, 'pehle sort karo' se sochta hai, binary search ka ek pakka template aur uske roop (partition bhi) lagata hai, greedy ko counter-example se jaanchta hai aur timed dohraao deta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 82 | Bubble, selection, insertion sort: kaise kaam karte hain (`elementary-sorts`) | 6 | 6 | 0 | 0 | 0 | **12** | 800-1100 | M | ✓ |
| 83 | Counting sort aur 'pehle sort karo' wali soch (`counting-sort-and-sort-thinking`) | 0 | 8 | 6 | 0 | 0 | **14** | 900-1300 | H | ✓ |
| 84 | Binary search: aadha-aadha karke khojo (`binary-search-basics`) | 2 | 10 | 4 | 0 | 0 | **16** | 1000-1300 | H | ✓ |
| 85 | Binary search boundaries: first/last, rotated array, peak (`binary-search-boundaries`) | 0 | 4 | 13 | 3 | 0 | **20** | 1200-1600 | H | ✓ |
| 86 | Greedy: abhi ka sabse accha, counter-example aur exchange (`greedy-basics`) | 0 | 8 | 9 | 1 | 0 | **18** | 1000-1800 | H | ✓ |
| 87 | Jawab par binary search: 'kya x se ho sakta hai?' (`binary-search-on-answer`) | 0 | 3 | 15 | 5 | 0 | **23** | 1300-1800 | H | ✓ |
| 88 | Dohraao: hashing, sorting aur binary search (timed mini-checkpoint) (`dohraao-hashing-and-search`) | 0 | 4 | 8 | 0 | 0 | **12** | 1000-1500 | H | ✓ |

**Module `s4-bits-math`: Bits aur maths ki neev** (CF 900-1700). Learner bitwise operators, bitmask, Gray code aur XOR ke tricks, divisors/sieve, modular arithmetic aur fast power ke sawaal hal karta hai, chhoti construction banata hai aur hashing ke jaal (anti-hash, boxing) jaanta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 89 | Bit manipulation: AND, OR, XOR, shifts (`bit-manipulation-basics`) | 2 | 10 | 4 | 0 | 0 | **16** | 1000-1400 | H | ✓ |
| 90 | Bitmask: subsets, submasks, prefix XOR, bit contribution (`bitmask-subsets-and-xor-tricks`) | 0 | 4 | 9 | 2 | 0 | **15** | 1300-1700 | M | ✓ |
| 91 | Number theory 1: divisors, sieve, gcd aur factorization (`number-theory-basics`) | 0 | 10 | 6 | 0 | 0 | **16** | 900-1300 | M | ✓ |
| 92 | Modular arithmetic aur fast power (`modular-arithmetic-and-fast-power`) | 0 | 6 | 8 | 0 | 0 | **14** | 1100-1500 | M | ✓ |
| 93 | Constructive I: jawab banao, dhoondho mat (`constructive-basics`) | 0 | 8 | 6 | 0 | 0 | **14** | 1000-1400 | L | ✓ |
| 94 | Hashing ke jaal: anti-hash, boxing aur Integer cache (`hashing-pitfalls`) | 0 | 2 | 4 | 0 | 0 | **6** | 1000-1400 | L | ✓ |

**Module `s4-contest-skills`: Contest skills I aur S4 ka ladder** (CF 1000-1500). Learner brute + random tests se galti pakadta hai, har contest upsolve karke galti-diary rakhta hai, aur bina topic ke 1000-1200 ke sawaal pehchaanta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 95 | Stress testing: brute + random tests se galti pakdo (`stress-testing`) | 0 | 4 | 6 | 0 | 0 | **10** | 1000-1500 | M | ✓ |
| 96 | Upsolving aur galti-diary: har contest se seekhna (`upsolving-and-practice-log`) | 0 | 4 | 4 | 0 | 0 | **8** | - | L | ✓ |
| 97 | Ladder 1000-1200: mixed practice + S4 ka dohraao (`ladder-1000-1200`) | 0 | 18 | 12 | 0 | 0 | **30** | 1000-1200 | H | ✓ |

**Checkpoint S4:** Virtual contest (Div 3 jaisa): 7 sawaal, 2 ghante 15 minute (CF 800-1500), target 4+ (Pupil performance) + mock interview #1 (45 min: 1 easy + 1 medium; S3 `interview-basics-and-mock-rubric` wala rubric 1-4: problem solving, coding, communication, testing; avg ≥ 2.5). Repair: tagged chapters ke apne bache (unsolved) C/D rung sawaal + ek editorial-dekha sawaal dobara, phir retake set. Pool: 9 + 9.


### S5. DSA 2: recursion, backtracking, linked list, stack-queue, heaps aur greedy

**Target:** CF 1200-1500 · interview medium (phone screen) · **Chapters:** 23 · **Sawaal:** 306 (14 / 100 / 169 / 23 / 0) · **Shabd:** 47,750 · **MCQ:** 154 · **Andaazan samay:** ~227 ghante (14 ghante/hafta par ~16 hafte)

**Stage ke baad learner:** Learner recursion tree se sochta hai, subsets/permutations/backtracking aur merge/quick sort likhta hai, pointer/reference trace karke linked list ko todta-jodta-ulta karta hai, stack/queue/deque (monotonic bhi) aur library PQ ke pattern lagata hai, amortized aur recurrence ka hisaab bolta hai, aur intervals + heap wale greedy se interview medium aur CF ~1400 ke sawaal hal karta hai.

**Module `s5-recursion`: Recursion, backtracking aur divide-and-conquer** (CF 1000-1800). Learner recursion tree aur 'leap of faith' se sochta hai, saare options (subsets, permutations, board) pruning ke saath aazmata hai, merge/quick sort samajhta hai aur timed dohraao deta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 98 | Recursion me bharosa: recursion tree aur leap of faith (`recursion-tree-and-leap-of-faith`) | 2 | 8 | 4 | 0 | 0 | **14** | 1000-1400 | H | ✓ |
| 99 | Lo ya chhodo: subsets aur subsequences (`subsets-and-subsequences`) | 0 | 5 | 7 | 0 | 0 | **12** | 1100-1500 | H | ✓ |
| 100 | Permutations aur combinations banana (`permutations-and-combinations`) | 0 | 4 | 7 | 0 | 0 | **11** | 1100-1500 | H | ✓ |
| 101 | Backtracking with pruning: board, grid aur constraint puzzles (`backtracking-with-pruning`) | 0 | 3 | 10 | 3 | 0 | **16** | 1100-1800 | H | ✓ |
| 102 | Merge sort aur divide and conquer: inversions ginna (`merge-sort-and-inversions`) | 0 | 3 | 7 | 1 | 0 | **11** | 1200-1600 | H | ✓ |
| 103 | Quick sort, partition aur quickselect (k-th element) (`quick-sort-and-quickselect`) | 0 | 3 | 6 | 0 | 0 | **9** | 1100-1500 | H | ✓ |
| 104 | Dohraao: recursion, backtracking aur divide-and-conquer (timed mini-checkpoint) (`dohraao-recursion-and-backtracking`) | 0 | 4 | 8 | 0 | 0 | **12** | 1100-1500 | H | ✓ |

**Module `s5-linked-lists`: Linked lists** (rating nahi). Learner pointer/reference ko trace karta hai, node se list banata, todta, jodta aur ulta karta hai; fast-slow pointer aur dummy node chalata hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 105 | Pointer aur reference: node jodne se pehle (`pointers-and-references`) | 6 | 6 | 0 | 0 | 0 | **12** | - | H |  |
| 106 | Linked list: dabbe jo agla pata rakhte (`linked-list-basics`) | 4 | 8 | 0 | 0 | 0 | **12** | - | H |  |
| 107 | Fast-slow pointers: beech ka node aur cycle (`linked-list-fast-slow`) | 0 | 6 | 6 | 0 | 0 | **12** | - | H |  |
| 108 | Linked list ulta karna aur uske kamaal (k-group, reorder) (`linked-list-reversal`) | 0 | 3 | 7 | 2 | 0 | **12** | - | H |  |
| 109 | Doubly aur circular list (LRU ki taiyaari) (`doubly-and-circular-lists`) | 0 | 3 | 5 | 0 | 0 | **8** | - | H |  |

**Module `s5-stacks-queues`: Stack, queue aur monotonic structures** (CF 1000-1800). Learner stack/queue/deque se brackets, expressions, min-stack, next-greater aur window-max ke sawaal hal karta hai, amortized aur recurrence ka hisaab bolta hai aur timed dohraao deta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 110 | Stack ke kaam: brackets, min-stack, undo (`stack-applications`) | 2 | 8 | 6 | 0 | 0 | **16** | 1000-1400 | H | ✓ |
| 111 | Queue aur deque: circular buffer, stacks se queue, simulation (`queue-deque-applications`) | 0 | 6 | 4 | 0 | 0 | **10** | 1000-1400 | H | ✓ |
| 112 | Expressions: infix, postfix, prefix (`expression-evaluation`) | 0 | 3 | 5 | 0 | 0 | **8** | 1100-1500 | M | ✓ |
| 113 | Monotonic stack: next greater, span, histogram (`monotonic-stack`) | 0 | 2 | 10 | 4 | 0 | **16** | 1300-1800 | H | ✓ |
| 114 | Monotonic deque: window ka maximum (`monotonic-deque`) | 0 | 3 | 7 | 3 | 0 | **13** | 1100-1800 | H | ✓ |
| 115 | Amortized analysis aur recurrences: 'har baar mehenga nahi' ka hisaab (`amortized-and-recurrence-analysis`) | 0 | 6 | 4 | 0 | 0 | **10** | 1200-1600 | H | ✓ |
| 116 | Dohraao: linked list, stack aur queue (timed mini-checkpoint) (`dohraao-lists-and-stacks`) | 0 | 4 | 8 | 0 | 0 | **12** | 1100-1500 | H | ✓ |

**Module `s5-heaps-greedy`: Priority queue patterns aur greedy II** (CF 1100-1900). Learner library PQ se top-k, k-way merge, running median aur scheduling ke pattern lagata hai, aur intervals aur heap wale greedy ko proof ke saath likhta hai (heap andar se S6 me, trees ke baad).

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 117 | Priority queue patterns: top-k, k-way merge, running median, scheduling (`priority-queue-patterns`) | 0 | 2 | 10 | 4 | 0 | **16** | 1300-1800 | H | ✓ |
| 118 | Intervals: merge, insert, overlap, minimum rooms (`intervals`) | 0 | 3 | 10 | 2 | 0 | **15** | 1200-1700 | H | ✓ |
| 119 | Greedy + sort/heap: deadlines, regret greedy, scheduling proofs (`greedy-with-sorting-and-heap`) | 0 | 3 | 8 | 4 | 0 | **15** | 1100-1900 | M | ✓ |

**Module `s5-review`: S5 ka ladder** (CF 1200-1400). Learner bina topic tag ke S4-S5 ke saare pattern mixed set me pehchaanta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 120 | Ladder 1200-1400: mixed practice + S5 ka dohraao (`ladder-1200-1400`) | 0 | 4 | 30 | 0 | 0 | **34** | 1200-1400 | H | ✓ |

**Checkpoint S5:** Virtual contest: 6 sawaal, 2 ghante (CF 1000-1600), target 3-4 (~1400 performance) + mock interview #2 (45 min, 2 medium: ek recursion/backtracking, ek stack/heap; ek me chhota DS khud design karna; avg ≥ 2.5). Repair: tagged chapters ke apne bache (unsolved) C/D rung sawaal + ek editorial-dekha sawaal dobara, phir retake set. Pool: 8 + 8.


### S6. DSA 3: trees, BST, trie aur graphs

**Target:** CF 1300-1700 · interview medium-hard (onsite) · **Chapters:** 23 · **Sawaal:** 308 (4 / 84 / 185 / 35 / 0) · **Shabd:** 49,350 · **MCQ:** 146 · **Andaazan samay:** ~245 ghante (14 ghante/hafta par ~18 hafte)

**Stage ke baad learner:** Learner binary tree aur BST ke traversal, recursion patterns, LCA aur construction likhta hai; binary heap ko andar se samajhta hai; trie lagata hai; graph ko padh kar BFS/DFS (bidirectional bhi), grid, cycle/bipartite, topological sort, 0-1 BFS, Dijkstra, Bellman-Ford/Floyd (difference constraints bhi), DSU aur MST sahi jagah chalata hai; CP wale edge-list trees sambhalta hai.

**Module `s6-binary-trees`: Binary trees** (CF 1100-1700). Learner tree banata, traverse karta, binary heap ko array me tree ki tarah samajhta hai, uske gun (height, diameter, balance) nikaalta, paths/LCA aur construction/serialization ke sawaal hal karta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 121 | Binary tree: parichay aur traversals (pre, in, post) (`tree-basics-traversals`) | 2 | 8 | 3 | 0 | 0 | **13** | 1100-1400 | H | ✓ |
| 122 | Heap andar se: binary heap, heapify, heap sort (`heap-internals`) | 0 | 6 | 3 | 0 | 0 | **9** | 1100-1400 | M | ✓ |
| 123 | Level order, iterative traversals aur views (`level-order-and-views`) | 0 | 4 | 10 | 0 | 0 | **14** | 1200-1500 | H | ✓ |
| 124 | Tree recursion patterns: height, diameter, balance, path sums (`tree-recursion-patterns`) | 0 | 4 | 14 | 2 | 0 | **20** | 1200-1600 | H | ✓ |
| 125 | Raaste aur LCA (lowest common ancestor) (`tree-paths-and-lca`) | 0 | 3 | 8 | 2 | 0 | **13** | 1300-1700 | H | ✓ |
| 126 | Tree banana aur string me badalna (serialization) (`tree-construction-serialization`) | 0 | 3 | 8 | 2 | 0 | **13** | 1300-1700 | H |  |

**Module `s6-bst-trie`: BST, ordered sets aur trie** (CF 1100-1800). Learner BST operations likhta hai, set/TreeSet ko balanced BST ki tarah use karta hai, aur trie se prefix aur dictionary ke sawaal hal karta hai (binary trie S9 me).

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 127 | BST: search, insert, delete, validate, k-th smallest (`bst-basics`) | 0 | 4 | 9 | 0 | 0 | **13** | 1200-1600 | H | ✓ |
| 128 | Library ke balanced BST: set/map, TreeMap aur order statistics (`ordered-sets-as-balanced-bst`) | 0 | 3 | 6 | 2 | 0 | **11** | 1100-1800 | M | ✓ |
| 129 | Trie: prefix ka ped, autocomplete, dictionary (`trie-basics`) | 0 | 3 | 6 | 1 | 0 | **10** | 1200-1600 | H | ✓ |
| 130 | Dohraao: binary tree, heap, BST aur trie (timed mini-checkpoint) (`dohraao-trees`) | 0 | 4 | 8 | 0 | 0 | **12** | 1200-1600 | H | ✓ |

**Module `s6-graph-basics`: Graphs ki neev** (CF 1000-1800). Learner graph padhta, BFS/DFS chalata, grid ko graph banata, edge-list wale tree ko root karta, cycle/bipartite aur topological sort karta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 131 | Graph: nodes, edges aur memory me rakhna (`graph-representation`) | 2 | 6 | 0 | 0 | 0 | **8** | 1000-1300 | H | ✓ |
| 132 | BFS aur DFS: graph me ghoomna (`bfs-and-dfs`) | 0 | 8 | 6 | 0 | 0 | **14** | 1100-1500 | H | ✓ |
| 133 | Grid graphs: flood fill, regions, multi-source BFS (`grid-graphs`) | 0 | 5 | 8 | 2 | 0 | **15** | 1200-1700 | H | ✓ |
| 134 | CP wale trees: edges se rooted tree, parent, depth, subtree size (`trees-as-graphs-cp`) | 0 | 4 | 8 | 2 | 0 | **14** | 1300-1700 | M | ✓ |
| 135 | Cycle detection aur bipartite graph (`cycles-and-bipartite`) | 0 | 2 | 7 | 1 | 0 | **10** | 1300-1700 | H | ✓ |
| 136 | Topological sort: kaam ka kram (DAG) (`topological-sort`) | 0 | 2 | 7 | 3 | 0 | **12** | 1100-1800 | H | ✓ |

**Module `s6-shortest-paths-dsu`: Shortest paths, DSU aur MST** (CF 1100-1900). Learner unweighted/0-1/bidirectional/weighted shortest path ka sahi algorithm chunta hai, difference constraints ko graph banata hai, DSU se groups jodta hai (agla khaali index bhi), MST banata hai aur timed dohraao deta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 137 | BFS se shortest path: multi-source, 0-1 BFS, state graph (`bfs-shortest-paths-and-states`) | 0 | 3 | 9 | 3 | 0 | **15** | 1100-1800 | M | ✓ |
| 138 | Dijkstra: weighted shortest path (`dijkstra`) | 0 | 2 | 7 | 3 | 0 | **12** | 1100-1900 | H | ✓ |
| 139 | Bellman-Ford aur Floyd-Warshall: negative edges aur saari jodiyan (`bellman-ford-floyd-warshall`) | 0 | 3 | 5 | 4 | 0 | **12** | 1100-1900 | M | ✓ |
| 140 | DSU (union-find): groups jodna aur poochna (`disjoint-set-union`) | 0 | 2 | 8 | 3 | 0 | **13** | 1300-1800 | H | ✓ |
| 141 | Minimum spanning tree: Kruskal aur Prim (`minimum-spanning-tree`) | 0 | 3 | 6 | 2 | 0 | **11** | 1100-1900 | M | ✓ |
| 142 | Dohraao: graphs, shortest paths, DSU aur MST (timed mini-checkpoint) (`dohraao-graphs`) | 0 | 2 | 10 | 0 | 0 | **12** | 1300-1700 | H | ✓ |

**Module `s6-review`: S6 ka ladder** (CF 1400-1600). Learner bina topic tag ke trees aur graphs ke pattern pehchaanta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 143 | Ladder 1400-1600: trees aur graphs mixed + S6 ka dohraao (`ladder-1400-1600`) | 0 | 0 | 29 | 3 | 0 | **32** | 1400-1600 | H | ✓ |

**Checkpoint S6:** Virtual contest: 6 sawaal, 2.5 ghante (CF 1200-1800), target 3+ + mock interview #3 (tree + graph, 45 min, avg ≥ 3) + OA simulation (3 sawaal, 90 min, 2/3; OA strategy S3 me sikhayi). Repair: tagged chapters ke apne bache (unsolved) C/D rung sawaal + ek editorial-dekha sawaal dobara, phir retake set. Pool: 11 + 11.


### S7. Dynamic programming: recursion se table tak

**Target:** CF 1400-1800 · interview medium-hard · **Chapters:** 16 · **Sawaal:** 231 (0 / 68 / 125 / 38 / 0) · **Shabd:** 34,450 · **MCQ:** 101 · **Andaazan samay:** ~188 ghante (14 ghante/hafta par ~13 hafte)

**Stage ke baad learner:** Learner kisi bhi DP sawaal me state aur transition likhta hai, recursion → memo → table → space ki seedhi chadhta hai, aur 1D, grid, knapsack, strings, LIS, state machine, interval (do khiladi minimax bhi), tree, bitmask aur ginti wale DP bina topic tag ke pehchaanta hai.

**Module `s7-dp-foundations`: DP ki neev** (CF 1000-1700). Learner DP ki seedhi (recursion → memo → table → space) aur 1D/grid DP likhta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 144 | DP ka parichay: yaad rakho, dobara mat karo (`dp-introduction`) | 0 | 8 | 4 | 0 | 0 | **12** | 1000-1400 | H | ✓ |
| 145 | Recursion se table: DP ki drills (`dp-from-recursion-drills`) | 0 | 14 | 6 | 0 | 0 | **20** | 1000-1300 | H | ✓ |
| 146 | 1D DP: pick / not pick, decodings, partitions, jumps (`dp-1d`) | 0 | 8 | 10 | 1 | 0 | **19** | 1200-1600 | H | ✓ |
| 147 | Grid DP: raaste, min path sum, rukaavatein (`dp-grids`) | 0 | 7 | 8 | 2 | 0 | **17** | 1200-1700 | H | ✓ |

**Module `s7-dp-classic`: Classic DP parivaar** (CF 1100-1900). Learner subset sum, knapsack ke roop, LCS/edit distance ('.' aur '*' bhi), LIS aur state machine DP likhta hai aur tags chhupe timed dohraao deta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 148 | Subset sum aur partition (`dp-subset-sum`) | 0 | 6 | 8 | 1 | 0 | **15** | 1300-1700 | H | ✓ |
| 149 | Knapsack: 0/1, unbounded aur coins ke roop (`dp-knapsack`) | 0 | 5 | 10 | 2 | 0 | **17** | 1300-1800 | H | ✓ |
| 150 | LCS parivaar: do strings par DP (`dp-lcs-family`) | 0 | 4 | 10 | 2 | 0 | **16** | 1100-1800 | H | ✓ |
| 151 | Edit distance aur pattern matching (wildcard) (`dp-edit-distance-matching`) | 0 | 2 | 6 | 4 | 0 | **12** | 1100-1900 | H | ✓ |
| 152 | LIS: sabse lamba badhta kram (O(n log n) bhi) (`dp-lis`) | 0 | 2 | 7 | 3 | 0 | **12** | 1100-1900 | H | ✓ |
| 153 | State machine DP: khareedo-becho, cooldown, k transactions (`dp-state-machines`) | 0 | 2 | 6 | 2 | 0 | **10** | 1100-1900 | H | ✓ |
| 154 | Dohraao: classic DP parivaar (tags chhupe, timed mini-checkpoint) (`dohraao-dp-classic`) | 0 | 4 | 10 | 0 | 0 | **14** | 1300-1700 | H | ✓ |

**Module `s7-dp-advanced-intro`: DP ke aage ke roop** (CF 1100-2000). Learner interval (do khiladi minimax bhi), tree, bitmask aur ginti/DAG DP ka pehla roop likhta hai (DP tez karna S10 me).

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 155 | Interval DP: range [i, j] par DP (`dp-intervals`) | 0 | 2 | 7 | 4 | 0 | **13** | 1100-2000 | M | ✓ |
| 156 | Trees par DP: subtree se jawab (`dp-on-trees-intro`) | 0 | 2 | 4 | 3 | 0 | **9** | 1100-2000 | M | ✓ |
| 157 | Bitmask DP ka parichay: chhote n par subsets (`dp-bitmask-intro`) | 0 | 0 | 6 | 3 | 0 | **9** | 1600-2000 | L | ✓ |
| 158 | Ginti DP aur DAG par DP: modulo aur double count se bachna (`dp-counting-and-dags`) | 0 | 2 | 5 | 3 | 0 | **10** | 1100-1900 | M | ✓ |

**Module `s7-dp-review`: DP ka dohraao** (CF 1300-1800). Learner bina topic bataye DP ka prakaar pehchaan kar state likhta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 159 | Kaunsa DP? pehchaan ka abhyaas (bina topic tag) (`dp-pattern-recognition`) | 0 | 0 | 18 | 8 | 0 | **26** | 1300-1800 | H | ✓ |

**Checkpoint S7:** DP marathon: 6 sawaal, 3 ghante (job raasta CF 1300-1700; CP raasta CF 1300-1900), 4+, har sawaal ke saath 'state + transition' likh kar + mock interview #4 (DP: recursion → memo → table → space, bolkar; avg ≥ 3). Pass par fork: job raasta S8, CP raasta S9 (dono bhi kar sakte hain). Repair: tagged chapters ke apne bache (unsolved) C/D rung sawaal + ek editorial-dekha sawaal dobara, phir retake set. Pool: 7 + 7.


### S8. Interview mastery: design rounds, pattern pehchaan, OA aur mocks (job raasta)

**Target:** SDE-1 / new grad: FAANG/MAANG aur top startups ke coding rounds: OA + phone screen + onsite (45 min me 2 medium ya 1 medium + 1 hard) + design-DS aur machine coding · **Chapters:** 23 · **Sawaal:** 135 (0 / 0 / 86 / 49 / 0) · **Shabd:** 49,200 · **MCQ:** 161 · **Andaazan samay:** ~149 ghante (14 ghante/hafta par ~11 hafte)

**Stage ke baad learner:** Learner 45 minute ke coding interview me clarify → examples → brute → optimize → code → test ka kram English me bolte hue chalata hai, follow-ups aur hints sambhalta hai, LRU/LFU/iterator/randomized-set/leaderboard jaise design-DS round aur startup ka machine coding round (OOP, SOLID, LLD katas) sambhalta hai, OA ke coding aur non-coding hisse ka plan chalata hai, apni bhasha (C++ ya Java) ke gehre sawaalon ka jawab deta hai, aur mock loop me rubric par 'hire' tak pahunchta hai. SDE-2+ ke liye LLD aur HLD tracks bhi.

**Module `s8-interview-method`: Interview ka tareeka** (CF 1300-1700). Learner interview ka advanced script (follow-ups, atakna, hints) English me chalata hai, saaf aur jaancha hua code likhta hai, aur complexity/trade-offs bol kar samjhata hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 160 | Coding interview II: follow-ups, atakna, hints aur 45 minute ka script (`coding-interview-process`) | 0 | 0 | 4 | 0 | 0 | **4** | - | H |  |
| 161 | Saaf interview code aur khud test karna (`clean-code-and-self-testing`) | 0 | 0 | 5 | 0 | 0 | **5** | 1300-1700 | H |  |
| 162 | Complexity aur trade-offs bolna: follow-ups ke saath (`complexity-communication-and-tradeoffs`) | 0 | 0 | 4 | 0 | 0 | **4** | - | H |  |

**Module `s8-design-ds`: Data structure design round** (CF 1200-1700). Learner O(1)/O(log n) operations wali classes (LRU, LFU, iterator, randomized set, leaderboard, booking, autocomplete, apna HashMap) aur randomized/maths ke interview sawaal design karke likhta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 163 | LRU cache design: hash map + doubly linked list (`design-lru-cache`) | 0 | 0 | 4 | 1 | 0 | **5** | - | H |  |
| 164 | LFU cache aur versioned key-value store (`design-lfu-and-time-based`) | 0 | 0 | 2 | 3 | 0 | **5** | - | H |  |
| 165 | Iterators aur data streams: peeking, flatten, moving average, median (`design-iterators-and-streams`) | 0 | 0 | 5 | 2 | 0 | **7** | - | H |  |
| 166 | O(1) randomized set, hit counter, rate limiter (`design-randomized-and-counters`) | 0 | 0 | 4 | 1 | 0 | **5** | - | H |  |
| 167 | Randomized aur maths ke interview sawaal: shuffle, reservoir, weighted pick, bade numbers (`randomized-and-math-for-interviews`) | 0 | 0 | 6 | 2 | 0 | **8** | 1200-1700 | H |  |
| 168 | Composite designs: leaderboard, booking, autocomplete, max-stack, O(1) counter, file system (`design-ordered-and-composite-structures`) | 0 | 0 | 5 | 3 | 0 | **8** | - | H |  |
| 169 | Khud banao: HashMap, circular buffer, API contract (`design-from-scratch`) | 0 | 0 | 5 | 1 | 0 | **6** | - | H |  |

**Module `s8-patterns`: Pattern pehchaan, hard set aur OA** (CF 1200-2200). Learner bina label ke sawaal dekh kar sahi auzaar chunta hai, 45 minute me hard sawaal (Euler path, bridges, BIT jaisi families bhi) karta hai aur OA ki partial-score strategy aur non-coding hisse chalata hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 170 | Pattern pehchaan: sawaal dekh kar sahi auzaar (`pattern-recognition-playbook`) | 0 | 0 | 14 | 4 | 0 | **18** | 1300-1800 | H | ✓ |
| 171 | Hard interview set: 45 minute me hard (`hard-interview-set`) | 0 | 0 | 0 | 20 | 0 | **20** | 1800-2200 | H | ✓ |
| 172 | Online assessment (OA): 90 minute, 2-3 sawaal, partial score (`online-assessment-strategy`) | 0 | 0 | 6 | 4 | 0 | **10** | 1200-1800 | H |  |

**Module `s8-language-rounds`: Bhasha ke rounds aur machine coding** (rating nahi). Learner apni bhasha ke gehre sawaal (memory, Collections/STL internals), OOP ke chaar stambh aur SOLID, concurrency ki basic baatein aur 90 minute ka machine coding round (LLD katas) sambhalta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 173 | C++ interview gehrai: RAII, smart pointers, move, virtual, STL internals (`cpp-interview-deep-dive`) | 0 | 0 | 0 | 0 | 0 | **0** | - | M |  |
| 174 | Java interview gehrai: JVM, GC, equals/hashCode, Collections internals, streams (`java-interview-deep-dive`) | 0 | 0 | 0 | 0 | 0 | **0** | - | M |  |
| 175 | (Optional) C++ wale ke liye Java: Collections ka nakshaa aur interview jitna Java (`java-for-cpp-learners`) | 0 | 0 | 0 | 0 | 0 | **0** | - | M |  |
| 176 | Concurrency basics: threads, locks, producer-consumer (interview level) (`concurrency-basics`) | 0 | 0 | 0 | 0 | 0 | **0** | - | M |  |
| 177 | OOP ke chaar stambh aur design principles: SOLID, strategy, factory, observer (`oop-pillars-and-design-principles`) | 0 | 0 | 0 | 0 | 0 | **0** | - | H |  |
| 178 | Machine coding round (startups): 90 minute me chalta hua mini-system (`machine-coding-round`) | 0 | 0 | 0 | 0 | 0 | **0** | - | H |  |

**Module `s8-mocks`: Mocks aur aakhri taiyaari** (CF 1300-2100). Learner phone screen aur onsite jaise poore mocks English think-aloud ke saath deta hai, rounds ka nakshaa aur sahi track (HLD, LLD, OS/DBMS/CN, aptitude) jaanta hai, behavioral kahaniyan taiyaar rakhta hai aur aakhri 30 din ka plan chalata hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 179 | Mock interviews: phone screen (6 mocks) (`mock-interviews-phone-screen`) | 0 | 0 | 12 | 0 | 0 | **12** | 1300-1700 | H |  |
| 180 | Mock interviews: onsite loop (6 mocks, medium-hard) (`mock-interviews-onsite`) | 0 | 0 | 6 | 6 | 0 | **12** | 1600-2100 | H |  |
| 181 | Hiring process, resume ka DSA hissa aur behavioral round (`hiring-process-and-behavioral`) | 0 | 0 | 0 | 0 | 0 | **0** | - | H |  |
| 182 | Aakhri 30 din ka plan aur galti-diary (`final-revision-plan`) | 0 | 0 | 4 | 2 | 0 | **6** | 1400-1900 | H |  |

**Checkpoint S8:** Poora loop (SDE-1 / new grad ka saboot): ek din me 3 mock round (2 coding + 1 design-DS) + 1 machine-coding mock (90 min, LLD kata), har khaane me rubric avg ≥ 3/4 aur koi khaana 1 nahi + 1 OA simulation (3 sawaal, 90 min, 2.5+ hal). SDE-2+ lakshya ho to LLD aur HLD tracks ke checkpoints bhi. Sawaal reserved pool se, hamare original. Repair: tagged chapters ke apne bache (unsolved) C/D rung sawaal + ek editorial-dekha sawaal dobara, phir retake set. Pool: 8 + 8 coding sawaal (kata alag).


### S9. CP 1: Pupil se Specialist (CF 1300-1600)

**Target:** CF 1300-1600 (Pupil → Specialist) · **Chapters:** 23 · **Sawaal:** 277 (0 / 21 / 181 / 75 / 0) · **Shabd:** 48,000 · **MCQ:** 140 · **Andaazan samay:** ~262 ghante (14 ghante/hafta par ~19 hafte)

**Stage ke baad learner:** Learner template, stress test II aur constant-factor ki aadaton (khaas kar Java) ke saath contest deta hai; chhote case se observation aur invariant (MEX bhi) nikaalta hai; __int128/BigInteger/long double, nCr mod p, SPF sieve, exchange-argument greedy, constructive, bitwise, binary trie aur permutation-cycle ke sawaal karta hai; sweep line, ternary search, meet in the middle, interactive format aur games ki neev sambhalta hai; Div 2 A-C tez karta hai.

**Module `s9-contest-craft`: Contest ka hunar** (CF 800-1900). Learner apna template, debugging checklist, stress testing II aur Java/C++ ki constant-factor aadatein rakhta hai, observation se sawaal todta hai aur A-B-C ki speed banata hai (Java wale ke liye C++ ka optional pul).

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 183 | (Optional) Java wale ke liye C++: STL ↔ Collections, bina pointer wala C++ aur template (`cpp-for-java-learners`) | 0 | 0 | 0 | 0 | 0 | **0** | - | – | ✓ |
| 184 | CP setup: local compiler, template, sanitizers aur contest ka din (`cp-setup-and-templates`) | 0 | 3 | 3 | 0 | 0 | **6** | 800-1400 | – | ✓ |
| 185 | Observation-first soch: chhote case, invariants, parity (`observations-and-invariants`) | 0 | 6 | 14 | 2 | 0 | **22** | 1000-1600 | L | ✓ |
| 186 | Contest me debugging: WA, TLE, RE ka checklist (`debugging-under-time`) | 0 | 0 | 8 | 0 | 0 | **8** | 1400-1800 | L | ✓ |
| 187 | Stress testing II aur apni template library (`stress-testing-advanced-and-templates`) | 0 | 0 | 0 | 4 | 0 | **4** | 1400-1900 | – | ✓ |
| 188 | Constant factor aur Java ki speed: byte reader, primitive collections, packing (`constant-factor-and-java-performance`) | 0 | 0 | 4 | 2 | 0 | **6** | 1500-1900 | – | ✓ |
| 189 | Div 2 A-B-C ki speed (`div2-abc-speed`) | 0 | 10 | 14 | 0 | 0 | **24** | 1000-1600 | L | ✓ |

**Module `s9-math-1`: CP maths I** (CF 1400-1900). Learner __int128/BigInteger/long double sahi jagah lagata hai, modular inverse, nCr mod p, ginti ke tareeke aur SPF/linear sieve chalata hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 190 | Bade numbers aur precision: BigInteger, __int128, long double (`big-integers-and-precision`) | 0 | 0 | 3 | 3 | 0 | **6** | 1500-1900 | – | ✓ |
| 191 | Modular inverse aur nCr mod p (`modular-inverse-and-ncr`) | 0 | 0 | 10 | 4 | 0 | **14** | 1400-1900 | L | ✓ |
| 192 | Combinatorics I: ginti ke tareeke (stars and bars, complement, contribution) (`combinatorics-basics`) | 0 | 0 | 11 | 7 | 0 | **18** | 1400-1900 | L | ✓ |
| 193 | Number theory II: SPF sieve, linear sieve, divisors ki ginti (`sieve-and-factorization-advanced`) | 0 | 0 | 8 | 4 | 0 | **12** | 1400-1800 | – | ✓ |

**Module `s9-greedy-constructive`: Greedy proofs, constructive aur bits** (CF 1300-2000). Learner greedy ko exchange argument se saabit karta hai, invariants se jawab banata hai, har bit ko alag sochta hai (binary trie se max XOR bhi) aur permutation ko cycles me todta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 194 | Greedy II: proof, exchange argument, priority queue (`greedy-proofs-exchange-argument`) | 0 | 0 | 12 | 6 | 0 | **18** | 1400-1900 | M | ✓ |
| 195 | Constructive II: invariants aur bade constructions (`constructive-algorithms-2`) | 0 | 0 | 10 | 6 | 0 | **16** | 1500-1900 | – | ✓ |
| 196 | Bitwise CP: har bit alag, AND/OR ke gun, XOR ke patterns (`bitwise-problem-patterns`) | 0 | 0 | 10 | 6 | 0 | **16** | 1300-1800 | M | ✓ |
| 197 | Binary trie: maximum XOR aur bitwise queries (`binary-trie-xor`) | 0 | 0 | 4 | 3 | 0 | **7** | 1600-2000 | L | ✓ |
| 198 | Permutations aur cycles (`permutations-and-cycles`) | 0 | 0 | 8 | 4 | 0 | **12** | 1300-1800 | L | ✓ |

**Module `s9-search-sweep`: Sweep, search aur naye formats** (CF 1300-2000). Learner events sweep, compression aur AP-difference, real/ternary search, meet in the middle, interactive protocol aur jeet-haar states sambhalta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 199 | Sweep line, events aur coordinate compression (`sweep-line-and-coordinate-compression`) | 0 | 0 | 9 | 4 | 0 | **13** | 1400-1800 | L | ✓ |
| 200 | Real numbers par binary search aur ternary search (`binary-search-on-reals-and-ternary`) | 0 | 0 | 5 | 3 | 0 | **8** | 1500-1900 | L | ✓ |
| 201 | Meet in the middle: 2^n ko 2^(n/2) banao (`meet-in-the-middle`) | 0 | 0 | 3 | 5 | 0 | **8** | 1600-2000 | L | ✓ |
| 202 | Interactive problems I: judge se baat karna (`interactive-problems-intro`) | 0 | 0 | 5 | 3 | 0 | **8** | 1400-1800 | – | ✓ |
| 203 | Games ka parichay: jeet-haar states, symmetry, Nim (`games-basics`) | 0 | 2 | 5 | 1 | 0 | **8** | 1300-1700 | L | ✓ |

**Module `s9-practice`: Rating ka plan aur S9 ka ladder** (CF 1500-1800). Learner virtual aur live contests ka hafte-war plan chalata hai aur bina topic ke 1500-1700 ke sawaal karta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 204 | Virtual contests aur rating ka plan (`virtual-contests-and-rating-plan`) | 0 | 0 | 4 | 4 | 0 | **8** | 1500-1800 | – | ✓ |
| 205 | Ladder 1500-1700: Specialist ka mixed set (`ladder-1500-1700`) | 0 | 0 | 31 | 4 | 0 | **35** | 1500-1700 | L | ✓ |

**Checkpoint S9:** 4 virtual contests (Div 2 jaisa, 2 ghante, hamare original sets): har ek me A-C, performance andaaza 1500+; har contest ka D tak upsolve. Saath me interactive aur constructive ka 1-1 technique test (45 min). Pool: 26 + 13 (rolling reserve).


### S10. CP 2: Specialist se Expert (CF 1600-1900)

**Target:** CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal · **Chapters:** 35 · **Sawaal:** 462 (0 / 0 / 117 / 345 / 0) · **Shabd:** 79,200 · **MCQ:** 208 · **Andaazan samay:** ~555 ghante (14 ghante/hafta par ~40 hafte)

**Stage ke baad learner:** Learner sparse table, Fenwick, segment tree (lazy bhi) aur offline queries; LCA/binary lifting, functional graphs, MST II, Euler tour, bridges, SCC, shortest-path modelling aur tree DP/rerooting; DP tez karna, bitmask, bitset, digit aur DP + data structure; hashing, KMP/Z, Manacher; CRT, phi, Lucas, inclusion-exclusion, expected value, Grundy, matrix power aur geometry I; aur 1600-1900 band ke ad-hoc, greedy, constructive aur binary-search sawaalon se Div 2 C-E karta hai; ICPC team ka format aur roles jaanta hai.

**Module `s10-range-queries`: Range query structures** (CF 1500-2100). Learner static aur dynamic range queries ke liye sahi structure (sparse table, BIT, segment tree, lazy, offline) chunta aur likhta hai; rectangles ka union bhi.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 206 | Sparse table aur RMQ: O(1) range min/max/gcd (`sparse-table-and-rmq`) | 0 | 0 | 5 | 5 | 0 | **10** | 1500-1900 | L | ✓ |
| 207 | Fenwick tree (BIT): updates ke saath prefix sums (`fenwick-tree`) | 0 | 0 | 8 | 7 | 0 | **15** | 1500-1900 | M | ✓ |
| 208 | Segment tree I: kisi bhi associative operation par range query (`segment-tree-basics`) | 0 | 0 | 8 | 9 | 0 | **17** | 1600-2000 | M | ✓ |
| 209 | Segment tree II: lazy propagation (range update + range query) (`segment-tree-lazy-propagation`) | 0 | 0 | 3 | 13 | 0 | **16** | 1800-2100 | L | ✓ |
| 210 | Offline queries: sort karke jawab, sweep + BIT (`offline-queries`) | 0 | 0 | 4 | 7 | 0 | **11** | 1600-2000 | L | ✓ |

**Module `s10-graphs-2`: Graphs II aur trees** (CF 1700-2200). Learner tree par queries (LCA, difference array, Euler tour), functional graphs, MST II, bridges/articulation, SCC, graph modelling aur tree DP/rerooting lagata hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 211 | LCA aur binary lifting (`lca-and-binary-lifting`) | 0 | 0 | 4 | 11 | 0 | **15** | 1700-2000 | L | ✓ |
| 212 | Functional graphs: har node se ek edge, rho shape aur k kadam (`functional-graphs`) | 0 | 0 | 2 | 4 | 0 | **6** | 1700-2000 | L | ✓ |
| 213 | MST II: path par max edge, second-best MST, Kruskal reconstruction tree, Borůvka (`mst-advanced`) | 0 | 0 | 2 | 8 | 0 | **10** | 1800-2200 | L | ✓ |
| 214 | Euler tour: tree ko array banao, subtree queries (`euler-tour-and-subtree-queries`) | 0 | 0 | 3 | 9 | 0 | **12** | 1700-2000 | – | ✓ |
| 215 | Bridges aur articulation points: low-link se naazuk link (`bridges-and-articulation-points`) | 0 | 0 | 2 | 5 | 0 | **7** | 1700-2000 | M | ✓ |
| 216 | SCC aur condensation DAG: Kosaraju, Tarjan aur DAG par DP (`scc-and-condensation`) | 0 | 0 | 2 | 6 | 0 | **8** | 1800-2100 | L | ✓ |
| 217 | Shortest path ke tricks: layered graph, state graph, modelling (`shortest-path-tricks`) | 0 | 0 | 3 | 11 | 0 | **14** | 1700-2100 | L | ✓ |
| 218 | Tree DP aur rerooting (`tree-dp-and-rerooting`) | 0 | 0 | 3 | 11 | 0 | **14** | 1700-2100 | M | ✓ |

**Module `s10-dp-2`: DP II** (CF 1700-2200). Learner DP tez karne ke saade tareeke (prefix, monotone queue, bounded knapsack), bitmask DP, bitset optimization, digit DP, data structure se tez transition aur expected value ka DP likhta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 219 | DP tez karna: prefix sums, monotonic queue, binary search, state kam karna (`dp-optimizations-intro`) | 0 | 0 | 3 | 7 | 0 | **10** | 1700-2000 | M | ✓ |
| 220 | Bitmask DP: assignment, TSP jaisa, subsets par DP (`bitmask-dp`) | 0 | 0 | 3 | 11 | 0 | **14** | 1800-2100 | M | ✓ |
| 221 | Bitset optimization: n³/64 aur n²/64 (`bitset-optimization`) | 0 | 0 | 2 | 7 | 0 | **9** | 1800-2200 | – | ✓ |
| 222 | Digit DP: 1 se N tak shart wale numbers ginna (`digit-dp`) | 0 | 0 | 3 | 11 | 0 | **14** | 1800-2100 | L | ✓ |
| 223 | DP + data structures: segment tree/BIT se transition (`dp-with-data-structures`) | 0 | 0 | 3 | 11 | 0 | **14** | 1800-2200 | L | ✓ |
| 224 | Probability aur expected value (linearity, DP on expectation) (`probability-and-expected-value`) | 0 | 0 | 3 | 10 | 0 | **13** | 1700-2100 | L | ✓ |

**Module `s10-strings-2`: Strings II** (CF 1700-2100). Learner string hashing (2D bhi, anti-hash se bach kar), prefix function, Z-function aur Manacher se string matching ke sawaal karta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 225 | String hashing: polynomial hash, do mod, anti-hash (`string-hashing`) | 0 | 0 | 4 | 10 | 0 | **14** | 1700-2100 | L | ✓ |
| 226 | KMP (prefix function) aur Z-function (`kmp-and-z-function`) | 0 | 0 | 4 | 10 | 0 | **14** | 1700-2100 | M | ✓ |
| 227 | Manacher aur palindromes (`manacher-and-palindromes`) | 0 | 0 | 3 | 8 | 0 | **11** | 1800-2100 | M | ✓ |

**Module `s10-math-3`: Maths III aur geometry I** (CF 1600-2200). Learner extended Euclid, CRT, phi aur exponent towers, Lucas/Legendre, inclusion-exclusion, Nim/Grundy (cyclic games bhi), matrix power ((min,+) bhi) aur integer geometry lagata hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 228 | Number theory III: extended Euclid, Diophantine aur CRT (`extended-euclid-and-crt`) | 0 | 0 | 3 | 10 | 0 | **13** | 1700-2100 | – | ✓ |
| 229 | Euler phi, Euler's theorem aur exponent towers (`euler-phi-and-exponent-towers`) | 0 | 0 | 2 | 10 | 0 | **12** | 1800-2200 | – | ✓ |
| 230 | nCr ke bade roop: Legendre, Kummer, Lucas aur mod p^k (`lucas-legendre-and-ncr-mod-composite`) | 0 | 0 | 0 | 10 | 0 | **10** | 1900-2200 | – | ✓ |
| 231 | Combinatorics II: inclusion-exclusion, Catalan, derangements (`inclusion-exclusion-and-counting-2`) | 0 | 0 | 3 | 14 | 0 | **17** | 1800-2200 | – | ✓ |
| 232 | Game theory: Nim aur Sprague-Grundy (`game-theory`) | 0 | 0 | 3 | 12 | 0 | **15** | 1600-2100 | – | ✓ |
| 233 | Matrix exponentiation: linear recurrences 10^18 tak (`matrix-exponentiation`) | 0 | 0 | 3 | 10 | 0 | **13** | 1800-2100 | – | ✓ |
| 234 | Geometry I: vectors, cross product, orientation, polygon area (`geometry-basics`) | 0 | 0 | 3 | 11 | 0 | **14** | 1700-2100 | – | ✓ |

**Module `s10-adhoc`: Ad-hoc, greedy aur maths: Div 2 C/D ka dil** (CF 1600-1900). Learner 1600-1900 band ke unlabeled greedy, observation, constructive, maths aur binary-search-on-answer sawaal pehchaan kar proof ya counter-example ke saath hal karta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 235 | Greedy aur observation 1800 par: sort key, jawab ki shakal, ulta process (`greedy-and-observations-1800`) | 0 | 0 | 4 | 14 | 0 | **18** | 1600-1900 | L | ✓ |
| 236 | Constructive aur maths ad-hoc 1800 par: parity, gcd, MEX, invariants (`constructive-and-math-adhoc-1800`) | 0 | 0 | 3 | 13 | 0 | **16** | 1600-1900 | – | ✓ |
| 237 | Binary search aur two pointers 1800 par: check me greedy, DP ya graph (`binary-search-and-two-pointers-1800`) | 0 | 0 | 2 | 12 | 0 | **14** | 1600-1900 | L | ✓ |

**Module `s10-icpc-team`: ICPC team ki shuruaat: format aur roles** (CF 1600-2200). Learner ICPC ka format aur niyam jaanta hai aur S10 se shuru hone wali team practice ke liye roles aur ek-computer ki strategy chalata hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 238 | ICPC: format, niyam aur raasta (`icpc-format-and-rules`) | 0 | 0 | 0 | 0 | 0 | **0** | - | – | ✓ |
| 239 | Team strategy: roles, ek computer, problems baantna (`team-roles-and-strategy`) | 0 | 0 | 6 | 10 | 0 | **16** | 1600-2200 | – | ✓ |

**Module `s10-ladder`: S10 ka ladder** (CF 1700-1900). Learner bina topic ke 1700-1900 ke sawaal (8 L2 entry, phir 1800-1900) hal karta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 240 | Ladder 1700-1900: Expert ka mixed set (`ladder-1700-1900`) | 0 | 0 | 8 | 28 | 0 | **36** | 1700-1900 | L | ✓ |

**Checkpoint S10:** 5 virtual contests (Div 2, A-E): har ek me 4+, performance andaaza 1800+ (kam se kam 3 baar) + ICPC jaisa mini-mock: 3 ki team, 5 ghante, 10 sawaal, ek computer, target 5+ (format aur roles `s10-icpc-team` me). Pool: 40 + 20 (rolling reserve).


### S11. CP 3: Expert se Candidate Master (CF 1900-2200)

**Target:** CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal · **Chapters:** 39 · **Sawaal:** 432 (0 / 0 / 0 / 416 / 16) · **Shabd:** 89,400 · **MCQ:** 205 · **Andaazan samay:** ~592 ghante (14 ghante/hafta par ~42 hafte)

**Stage ke baad learner:** Learner 1900-2200 band ke core: hard constructive/ad-hoc, greedy + DP + contribution counting, advanced DP states, persistent/merge-sort/dynamic segment trees, treap, sqrt/Mo, DSU II/III, small-to-large, CHT, D&C DP, SOS aur advanced counting; aur ICPC wale: HLD, centroid, virtual tree, flows, matching, min-cost flow, 2-SAT, block-cut tree, Euler paths, suffix array/automaton, Aho-Corasick, FFT/NTT, Möbius, BSGS, Gauss, Miller-Rabin aur geometry II/III lagata hai.

**Priority (CF-only learner ke liye):** pehle **core** (18 chapters, 238 sawaal) + `ladder-1900-2200`; **ICPC-pehle** chapters (18, 172 sawaal) `icpc-notebook` ke prereqs hain; **stretch** (3, 22 sawaal) baad me. Poori list §4 me.

**Module `s11-advanced-ds`: Advanced data structures** (CF 1800-2300). Learner segment tree descend, merge sort tree, dynamic aur persistent segment tree, treap, sqrt/Mo (updates aur trees ke saath), CDQ, weighted/parity/rollback DSU aur small-to-large lagata hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 241 | Segment tree III: descend, merge sort tree, dynamic segment tree, beats ki jhalak (`merge-sort-tree-and-dynamic-segment-tree`) | 0 | 0 | 0 | 9 | 0 | **9** | 1900-2300 | – | ✓ |
| 242 | Persistent segment tree: versions, range k-th aur descend (`persistent-segment-tree`) | 0 | 0 | 0 | 10 | 0 | **10** | 2000-2300 | – | ✓ |
| 243 | Treap aur implicit treap: split/merge se array operations (`treaps-and-implicit-keys`) | 0 | 0 | 0 | 9 | 0 | **9** | 2000-2300 | – | ✓ |
| 244 | Sqrt decomposition aur Mo's algorithm (`sqrt-decomposition-and-mo`) | 0 | 0 | 0 | 12 | 0 | **12** | 1800-2200 | – | ✓ |
| 245 | CDQ divide and conquer: 3D dominance aur offline timeline (`cdq-divide-and-conquer`) · ICPC-pehle | 0 | 0 | 0 | 8 | 0 | **8** | 2000-2300 | – | ✓ |
| 246 | DSU II: weighted (potential) aur parity DSU (`weighted-and-parity-dsu`) | 0 | 0 | 0 | 6 | 0 | **6** | 1800-2200 | – | ✓ |
| 247 | DSU III: ulta samay, rollback aur offline dynamic connectivity (`rollback-dsu-and-offline-connectivity`) · stretch | 0 | 0 | 0 | 6 | 0 | **6** | 1900-2300 | – | ✓ |
| 248 | Small-to-large merging aur DSU on tree (`small-to-large-and-dsu-on-tree`) | 0 | 0 | 0 | 10 | 0 | **10** | 1900-2200 | – | ✓ |

**Module `s11-advanced-trees`: Advanced trees** (CF 2000-2300). Learner path queries ke liye HLD, saare paths ke liye centroid decomposition, k khaas nodes ke liye virtual tree aur tree isomorphism ke liye hashing likhta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 249 | Heavy-light decomposition: path queries log² n me (`heavy-light-decomposition`) · ICPC-pehle | 0 | 0 | 0 | 9 | 0 | **9** | 2000-2300 | – | ✓ |
| 250 | Centroid decomposition: saare paths ka hisaab (`centroid-decomposition`) · ICPC-pehle | 0 | 0 | 0 | 9 | 0 | **9** | 2000-2300 | – | ✓ |
| 251 | Virtual tree aur tree hashing: k khaas nodes aur isomorphism (`virtual-tree-and-tree-hashing`) · ICPC-pehle | 0 | 0 | 0 | 9 | 0 | **9** | 2000-2300 | – | ✓ |

**Module `s11-dp-optimizations`: DP optimizations** (CF 2000-2400). Learner CHT/Li Chao, divide-and-conquer DP, Knuth aur Aliens trick, slope trick, SOS DP aur advanced states (broken profile, insertion, ordering) lagata hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 252 | Convex hull trick aur Li Chao tree (`convex-hull-trick-and-li-chao`) | 0 | 0 | 0 | 9 | 1 | **10** | 2000-2400 | – | ✓ |
| 253 | Divide-and-conquer DP: opt monotone ho to (`divide-and-conquer-dp`) | 0 | 0 | 0 | 7 | 1 | **8** | 2000-2400 | – | ✓ |
| 254 | Knuth optimization aur Aliens (WQS) trick (`knuth-and-aliens-trick`) · stretch | 0 | 0 | 0 | 7 | 1 | **8** | 2100-2400 | – | ✓ |
| 255 | Slope trick: convex piecewise-linear DP heaps se (`slope-trick-basics`) · stretch | 0 | 0 | 0 | 7 | 1 | **8** | 2100-2400 | – | ✓ |
| 256 | SOS DP: subsets ka jod aur bitmask transforms (`sos-dp`) | 0 | 0 | 0 | 8 | 0 | **8** | 2000-2300 | – | ✓ |
| 257 | Advanced DP states: broken profile, insertion DP, ordering, contribution (`advanced-dp-states`) | 0 | 0 | 0 | 15 | 1 | **16** | 2000-2400 | – | ✓ |

**Module `s11-graphs-3`: Graphs III** (CF 1900-2400). Learner max flow/min cut (lower bounds bhi), bipartite matching (Hall, König, path cover), min-cost flow aur Hungarian, 2-SAT, block-cut tree aur Euler path ke sawaal model karke hal karta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 258 | Max flow aur min cut (Dinic) (`max-flow-and-min-cut`) · ICPC-pehle | 0 | 0 | 0 | 13 | 1 | **14** | 2000-2400 | – | ✓ |
| 259 | Bipartite matching: Kuhn, Hopcroft-Karp, König, Hall aur path cover (`bipartite-matching-hall-and-konig`) · ICPC-pehle | 0 | 0 | 0 | 11 | 1 | **12** | 2000-2400 | – | ✓ |
| 260 | Min-cost flow aur assignment: potentials aur Hungarian (`min-cost-flow-and-assignment`) · ICPC-pehle | 0 | 0 | 0 | 8 | 1 | **9** | 2100-2400 | – | ✓ |
| 261 | 2-SAT: shartein ko graph banao (`two-sat`) · ICPC-pehle | 0 | 0 | 0 | 8 | 0 | **8** | 2000-2300 | – | ✓ |
| 262 | Biconnected components aur block-cut tree (`biconnected-components-and-block-cut-tree`) · ICPC-pehle | 0 | 0 | 0 | 8 | 0 | **8** | 2000-2300 | – | ✓ |
| 263 | Euler path aur circuit: Hierholzer (`euler-paths`) | 0 | 0 | 0 | 6 | 0 | **6** | 1900-2300 | – | ✓ |

**Module `s11-strings-3`: Strings III** (CF 2000-2400). Learner suffix array + LCP (Lyndon/Duval bhi), Aho-Corasick aur suffix automaton likhta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 264 | Suffix array aur LCP (Kasai) (`suffix-array-and-lcp`) · ICPC-pehle | 0 | 0 | 0 | 10 | 1 | **11** | 2000-2400 | – | ✓ |
| 265 | Aho-Corasick: kai patterns ek saath (`aho-corasick`) · ICPC-pehle | 0 | 0 | 0 | 7 | 1 | **8** | 2000-2400 | – | ✓ |
| 266 | Suffix automaton: clones, distinct substrings aur LCS (`suffix-automaton`) · ICPC-pehle | 0 | 0 | 0 | 7 | 1 | **8** | 2100-2400 | – | ✓ |

**Module `s11-math-4`: Maths IV aur geometry II** (CF 1900-2400). Learner Möbius, BSGS/primitive root/interpolation, advanced counting (Stirling, Burnside, Prüfer), FFT/NTT, Gauss (cycle wale EV, matrix-tree) aur XOR basis, Miller-Rabin aur randomized tareeke, aur convex hull, circles aur half-plane wali geometry lagata hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 267 | Möbius aur multiplicative functions (`mobius-and-multiplicative-functions`) · ICPC-pehle | 0 | 0 | 0 | 8 | 1 | **9** | 2000-2400 | – | ✓ |
| 268 | Number theory IV: baby-step giant-step, primitive root, Lagrange interpolation (`number-theory-advanced`) · ICPC-pehle | 0 | 0 | 0 | 7 | 1 | **8** | 2000-2400 | – | ✓ |
| 269 | Counting III: Stirling, Bell, Burnside, ballot, Prüfer aur generating functions (`advanced-counting`) | 0 | 0 | 0 | 11 | 1 | **12** | 1900-2400 | – | ✓ |
| 270 | FFT aur NTT: polynomial multiplication (`fft-and-ntt`) · ICPC-pehle | 0 | 0 | 0 | 8 | 1 | **9** | 2100-2400 | – | ✓ |
| 271 | Linear algebra: Gaussian elimination aur XOR basis (`linear-algebra-for-cp`) · ICPC-pehle | 0 | 0 | 0 | 11 | 0 | **11** | 2000-2300 | – | ✓ |
| 272 | Randomized algorithms, Miller-Rabin aur hashing tricks (`primality-and-randomized-algorithms`) | 0 | 0 | 0 | 10 | 0 | **10** | 1900-2300 | – | ✓ |
| 273 | Geometry II: convex hull, point in polygon aur sweep line (`convex-hull-and-sweep-line`) · ICPC-pehle | 0 | 0 | 0 | 10 | 0 | **10** | 1900-2300 | – | ✓ |
| 274 | Geometry III: lines, circles, half-planes aur minimum enclosing circle (`geometry-circles-and-half-planes`) · ICPC-pehle | 0 | 0 | 0 | 11 | 1 | **12** | 2000-2400 | – | ✓ |

**Module `s11-problem-solving-2000`: 2000 par problem solving** (CF 1900-2300). Learner hard constructive/ad-hoc, 2000 band ke greedy + DP + ginti, interactive II aur advanced search ke sawaal karta hai aur 1900-2200 ladder ke 60%+ khud karta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 275 | Hard constructive aur ad-hoc (`constructive-and-adhoc-hard`) | 0 | 0 | 0 | 24 | 0 | **24** | 1900-2300 | – | ✓ |
| 276 | Interactive problems II: adaptive judge aur query budget (`interactive-problems-advanced`) | 0 | 0 | 0 | 10 | 0 | **10** | 1900-2300 | – | ✓ |
| 277 | Advanced search: parallel binary search, ratio optimization, tree par descend (`advanced-search-techniques`) | 0 | 0 | 0 | 10 | 0 | **10** | 1900-2300 | – | ✓ |
| 278 | 2000 par greedy, DP aur ginti: chhota state, exchange + DP, contribution (`greedy-dp-and-counting-2000`) | 0 | 0 | 0 | 18 | 0 | **18** | 1900-2300 | – | ✓ |
| 279 | Ladder 1900-2200: Candidate Master ka mixed set (`ladder-1900-2200`) | 0 | 0 | 0 | 50 | 0 | **50** | 1900-2200 | – | ✓ |

**Checkpoint S11:** 6 virtual contests (Div 2 / Div 1+2 jaisa): Div 2 me A-E, 3 me performance andaaza 2100+ + har core technique module ka test (1 L3 sawaal, 45 min) + ICPC regional mock (team, 5 ghante, 12 sawaal, ek computer, target 7+). Pool: 62 + 31 (rolling reserve).


### S12. Contest craft aur ICPC: team, notebook aur regionals

**Target:** CF 2000-2200 banaye rakhna · ICPC regional medal-zone · **Chapters:** 5 · **Sawaal:** 100 (0 / 0 / 18 / 72 / 10) · **Shabd:** 8,300 · **MCQ:** 30 · **Andaazan samay:** ~128 ghante (14 ghante/hafta par ~9 hafte)

**Stage ke baad learner:** Learner individual contest strategy (kram, penalty, Div 1 vs Div 2) chalata hai, blind mixed sets me pakka hota hai, 3 ki team ke saath ek computer par roles baant kar kaam karta hai, tested 25-page notebook (snippet → chapter nakshe ke saath) rakhta hai aur regional-level mocks me medal-zone ke barabar solve karta hai.

**Module `s12-contest-craft`: Contest craft** (CF 1800-2400). Learner individual contest strategy (kram, penalty, Div 1 vs Div 2) aur blind mixed sets me pakka hota hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 280 | Contest strategy: Div 1, Div 2, kram, penalty aur rating ka khel (`contest-strategy-individual`) | 0 | 0 | 4 | 6 | 0 | **10** | 1900-2200 | – | ✓ |
| 281 | Blind mixed sets: topic bataye bina (S9-S11 sab) (`mixed-practice-blind-sets`) | 0 | 0 | 0 | 31 | 2 | **33** | 1800-2400 | – | ✓ |

**Module `s12-icpc`: ICPC team practice** (CF 1400-2400). Learner tested 25-page notebook (snippet → chapter nakshe ke saath) banata hai, ICPC ke khaas prakaar pehchaanta hai aur 5 ghante ke regional mocks deta hai.

| # | Chapter (`slug`) | L0 | L1 | L2 | L3 | L4 | Kul | CF | Int | ICPC |
|---|---|---|---|---|---|---|---|---|---|---|
| 282 | ICPC notebook: team ka 25-page reference document (`icpc-notebook`) | 0 | 0 | 0 | 9 | 0 | **9** | - | – | ✓ |
| 283 | ICPC ke khaas prakaar: geometry, lambi implementation, ad-hoc, format (`icpc-problem-archetypes`) | 0 | 0 | 2 | 8 | 2 | **12** | 1900-2400 | – | ✓ |
| 284 | ICPC mock regionals: 3 poore 5-ghante ke set (`icpc-mock-regionals`) | 0 | 0 | 12 | 18 | 6 | **36** | 1400-2400 | – | ✓ |

**Checkpoint S12:** Final: (1) 3 rated contests me 2000+ performance (learner ka apna account); (2) 3 poore ICPC team mocks (5 ghante, 10-12 sawaal, ek computer), 2 me medal-zone ke barabar (7+/12); (3) 25-page team notebook taiyaar, snippet → chapter nakshe ke saath, har snippet tested; (4) solo 2200-band set: 5 sawaal, 3 ghante, 3+. Pool: 41 + 21 (rolling reserve).

### S13. CP 4: Candidate Master se Master (CF 2200-2500) (tay, abhi JSON me nahi)

Owner (25 Dec 2026): plan me jodo, banana baad me. **Kyun:** S11-S12 ka sabse upar ka rating 2,400 hai aur L4 ke sirf 26 sawaal
hain; 2200-2500 ke liye volume chahiye. **Kitna:** ~300 sawaal, L3 ~120 aur L4 ~180, CF 2200-2600. **Kram:** S12 ke baad;
prereq S11 ka core aur `ladder-1900-2200`. Pehle S6-S8 (job raasta), phir S9-S12, phir ye.

| Module (kaccha naksha) | Sawaal | Kya |
|---|---|---|
| Hard ad-hoc aur constructive | ~70 | Invariant dhoondhna, extremal construction, interactive |
| Hard DP | ~65 | Slope trick, aliens, DP of DP, profile, state ghatana |
| Data structures milakar | ~55 | HLD + segment tree, persistent, offline divide and conquer, sqrt |
| Graphs, flows aur strings | ~50 | Min cut ka modelling, block-cut tree, suffix structures |
| Ginti aur number theory | ~35 | Generating functions, Mobius, linear recurrences |
| Timed mixed sets (topic chhupa) | ~25 | 5 x 5, 2200-2500 |

**Ho gaya kab:** har sawaal validator PASS, aur ek 2200+ rating wala insaan har L4 ko hal karke dekhe (is level par AI ki
apni jaanch kaafi nahi). Banate waqt `dsa-cp.json`, totals aur chapter cards isi ke saath badlenge.

## 15. Launch v1: kya pehle, aur kyun

**Proposal (JSON `launch_v1`):** S0, S1, S2, S3 poore. **68 chapters, 920 sawaal** (L0 597 · L1 297 · L2 26 · L3 0 · L4 0), 121,850
shabd reading, 489 quiz MCQ. S0-S3 ke checkpoints ka pool (pehla set + retake) 78, kul **998**.

**Kyun ye:**
1. **Owner ki maang ka pehla hissa poora:** jisko kuch nahi aata, wo pehle din se ek band raasta paata hai: pehla program
   → neev → bhasha → pehla timed contest, chaar checkpoints ke saath.
2. **CONTENT-FORMAT §1 ke DSA launch scope (1,000) ke andar, pool samet** (998). Launch set apne prereqs me band
   hai: koi chapter launch ke bahar wale chapter par nirbhar nahi (check ne jaancha).
3. **Asli milestone par khatam:** S3 ka "driving test" (CF 800-1000, DSA-ready). Pehle wala cut S4 ke ek module ke beech
   khatam hota tha, bina checkpoint ke.
4. **Samay ka hisaab:** kamzor learner ko S0-S3 me ~372 ghante lagte hain (14 ghante/hafta par ~27 hafte). Basics
   jaanne wala fast lane learner S3 se shuru karta hai: ~147 ghante (~11 hafte), aur v1.1 (launch + 3-4 hafte)
   us se pehle aa jaata hai.
5. **Sabse aasan review pehle:** launch ke 597 sawaal L0 hain; ye machine gates + sample review se jaate hain (neeche).
6. **Agar owner launch me S4 ka module bhi chahe** (purana 979 wala cut): tab DSA launch scope ≥ 1,060 karna hoga aur
   `s4-array-techniques` ke aakhir `dohraao-array-techniques` hi module test ka kaam karega. `s4-hashing` launch me jodne ka
   vikalp ab nahi (pool samet 1,100+).

**Waves (andaaza):**

| Wave | Kya | Kab (andaaza) | Chapters | Sawaal (L0 / L1 / L2 / L3 / L4) | Kul |
|---|---|---|---|---|---|
| v1 (launch) | S0-S3 poora (S3 ke driving test par khatam) | Launch | 68 | 597 / 297 / 26 / 0 / 0 | 920 |
| v1.1 | S4 ke `s4-array-techniques` + `s4-hashing` | Launch + 3-4 hafte | 13 | 0 / 91 / 103 / 8 / 0 | 202 |
| W2 | S4 ke baaki 3 module + S5 | Launch + 8-10 hafte | 39 | 24 / 209 / 283 / 34 / 0 | 550 |
| W3 | S6 (trees, graphs) + S7 (DP) | Launch + 16-18 hafte | 39 | 4 / 152 / 310 / 73 / 0 | 539 |
| W4 | S8 (job finish): job raasta poora | Launch + 22 hafte | 23 | 0 / 0 / 86 / 49 / 0 | 135 |
| W5 | S9 + S10 (CP: Specialist → Expert, ICPC team ki shuruaat) | Launch + 30 hafte | 58 | 0 / 21 / 298 / 420 / 0 | 739 |
| W6 | S11 + S12 (Candidate Master + ICPC) | Launch + 40 hafte | 44 | 0 / 0 / 18 / 488 / 26 | 532 |

Interactive sawaal (18: `interactive-problems-intro`, `interactive-problems-advanced`) interactor slice (§16 #2)
par atke hain: W5 739 (interactor ke bina 731), W6 532 (bina 522).

**Build sheet (har wave ka kaam, imaandar ginti):** editorial shabd §5d ke target se (S0-S4 public, S5+ premium; `free_modules`
suggestion ke hisaab se), review ka default: **S1-S8 ke L1-L3: 100%** (45 minute har sawaal), **L0: 10% sample** (machine
gates + mutation, 20 minute), **S9-S12: 10% sample** (45 minute). Hands-on = S0-S3 ke lessons ke C++ + Java task.

| Wave | Sawaal | Editorial shabd (andaaza) | Review ghante | Hands-on tasks | Runnable lesson code blocks | Checkpoint pool |
|---|---|---|---|---|---|---|
| v1 (launch) | 920 | 1.31M | ~262 | 116 | 560 | 78 |
| v1.1 | 202 | 0.63M | ~152 | 0 | 106 | 0 |
| W2 | 550 | 2.90M | ~395 | 0 | 294 | 34 |
| W3 | 539 | 3.98M | ~401 | 0 | 294 | 36 |
| W4 | 135 | 1.04M | ~101 | 0 | 130 | 16 |
| W5 | 739 | 5.74M | ~55 | 0 | 360 | 99 |
| W6 | 532 | 4.25M | ~40 | 0 | 262 | 155 |
| **Kul** | **3,617** | **19.84M** | **~1,406** | **116** | **2,006** | **418** |

Launch ka review ~262 ghante: 7 hafte me ~37 ghante/hafta, yaani lagbhag 1 poora reviewer. Launch ke editorials
~1.31M shabd. Poore track ka review ~1,406 ghante aur editorials ~19.8M shabd; ye LEARN-V2 §3h ke ~600
ghante (saare 5,000 coding sawaal) se bahut zyada hai, isliye review coverage ka faisla owner ka (§19 #11).

**Banane ka kram:**
1. **Gate pehle:** owner editorial ki bhasha (C++/Java walkthrough) aur L0 editorial (800 shabd + validator ki chhoot) par haan
   kahe, phir sample. (EDITORIAL-STYLE abhi Python me samjhaata hai; is track me C++/Java ke bina "dono first-class" toot
   jaata hai.)
2. **Sample-first (LEARN-V2 §3g):** 10 lessons poore (`hello-world-in-studio`, `errors-are-friends`, `for-loop`,
   `pattern-printing`, `arrays-intro`, `strings-basics`, `recursion-intro`, `sorting-with-comparators`, `cf-800-archetypes`,
   `sliding-window-variable`) par sirf **13 sawaal**: 1-1 L0 `hello-world-in-studio`, `for-loop`, `pattern-printing`,
   `arrays-intro`, `strings-basics`, `recursion-intro` se; 1-1 L1 `sorting-with-comparators` aur `cf-800-archetypes` se; 1 L2
   aur 1 L3 `sliding-window-variable` se; 2 fix-the-bug `errors-are-friends` se; 1 blank-file L1 `ladder-800` se. Owner ki haan
   ke baad hi poore sets.
3. **Har wave me:** pehle lessons (taaki editorial unhi shabdon me likhe), phir practice sets module-war; bundle 20-50 items
   (CONTENT-FORMAT §3); 30+ sawaal wale chapter do bundle me.
4. **Gates:** sawaal PROBLEM-STANDARD §5 (validator, references sahmat, brute, wrong solutions, mutation ≥ 95%, TL);
   lessons CONTENT-FORMAT §11 gate 8 (har code ka `expected_output`).
5. **Free/Plus (suggestion):** `free_modules` = S0-S4 ke modules (interview easy-medium aur CF ~1200 tak), aage Plus; ya poora
   trunk free. Owner ka faisla (CONTENT-CATALOG: "bada hissa free").
6. **W5 se pehle:** L3/L4 ke Python reference ka faisla (PyPy ya C++ se expected outputs; §16 #10). W5-W6 ke 934 L3/L4
   sawaal isi par tike hain.

## 16. Format aur platform me kya chahiye (abhi nahi hai)

| # | Zaroorat | Kyun | Kab tak / tab tak |
|---|---|---|---|
| 1 | `lesson@1` ke `course` enum me `dsa` | Abhi sirf cn, os, dbms, lld, ood, lang-*, sql, hld | **Launch se pehle zaroori** (schema + importer ka chhota dev slice) |
| 2 | Interactor (`dsa-problem@1` me nahi; PROBLEM-STANDARD §3 me hai) | `interactive-problems-intro` (8), `interactive-problems-advanced` (10) | W5 se pehle; tab tak in chapters me reading + local interactor, sawaal `blocked: interactor` (§15 me with/without ginti) |
| 3 | Studio ka stress mode (solution + brute + generator ka loop) | `stress-testing`, `stress-testing-advanced-and-templates` | **W2 blocker** (S4 ka `stress-testing` isi par); local tareeka `local-setup-and-debugger` me sikhaya |
| 4 | Timed set (timer + jama hui problem list; scoreboard zaroori nahi) | Har checkpoint, `first-virtual-contest`, dohraao ke mini-checkpoints | **Launch se pehle zaroori**. Pura virtual contest (taaza scoreboard) aur team contest (3 log, ek queue) W5 tak |
| 5 | Mock interview (AI interviewer + rubric ka draft score) | S4 se checkpoints, S8 | W2 tak; tab tak rubric wala self-review form (`interview-basics-and-mock-rubric`) |
| 6 | "Performance andaaza" contest ke baad | S9-S12 checkpoints rating band par | Hamare sawaalon ke `rating` field se seedha formula |
| 7 | Reserved pool: sawaal jo practice me na dikhen | Checkpoints taaza rahein | **Launch se pehle zaroori** (pool ko practice listing se chhupana) |
| 8 | Ladder aur dohraao me topic tag AC tak chhupana | Topic-blind practice | Ladder ke sawaalon par `tags.topics` me sirf "mixed" dikhana |
| 9 | Runner: Java bada-stack `Thread`, C++ `__gnu_pbds`, **C++ stack size** | Recursion depth, ordered-set chapters | Runner par ek baar jaanch (C++ stack ~8 MB maan kar notes likhe hain); na chale to chapter me vikalp |
| 10 | Python reference zaroori hai (expected outputs usi se), par L3/L4 par CPython TL me nahi aata | S10-S12 | **W5 se pehle faisla**: `pypy` reference ya C++ se expected outputs (schema badlaav, "Faisle" me likhna) |
| 11 | Constructive ke liye `custom` checker | `constructive-*`, kai CP chapters | Schema me hai; runner par jaanch |
| 12 | Editorial ki samjhaai C++/Java me | EDITORIAL-STYLE Python me samjhaata hai | **Sample se pehle owner ki haan** (§15 kadam 1) |
| 13 | Hands-on dono bhasha me | `hands_on` ka har item ek bhasha ka | Do items (C++ + Java); schema 3 tak deta hai |
| 14 | Virtual-contest set generator | §10 ka contest pool (~424) | W2 tak (S4 ke weekly sets); CP bank se band ke hisaab se |
| 15 | L0 editorial ki validator chhoot (`### Seedha tareeka`, 800 shabd) | 625 L0 sawaal par brute → optimal ka natak | **Launch se pehle** (owner ki haan + validator slice) |
| 16 | Java starter me band (collapsed) `In` class | S1-S2 Java learner ka bojh | Launch se pehle (starter template + editor me fold) |
| 17 | 'CF jaisa TL (1×)' Java submissions ke saath | CP raasta ke Java learner ko 2× ka sahara na mile | W5 tak (S9 se dikhe) |
| 18 | Statement par Hinglish glossary toggle | English dheere-dheere (§5d) | Launch se pehle (S3 ke `en` statements) |
| 19 | `mcq@1` output-predict sets aur `system-design@1` LLD katas is track me | Deep dives, concurrency, OOP, machine coding | W4 tak |

## 17. Originality ke niyam (is curriculum par)

- Curriculum sirf skills, patterns aur archetypes ke naam leta hai (jaise "padosi na chuno", "do deewaron ke beech paani",
  "board par queens", "bars me sabse bada rectangle", "array ko non-decreasing banane ka min kharch"); kisi site ka sawaal,
  uska naam, number ya link kahin nahi.
- Algorithms aur data structures ke naam (Kadane, Dijkstra, KMP, Floyd-Warshall, LRU, edit distance, Hungarian, Burnside)
  algorithms ke hain, kisi site ke sawaal nahi; wo theek hain. Codeforces, Div 2 aur ICPC ka naam sirf lakshya aur format ke
  liye hai. Public past contests ki salah aam hai: koi contest ka naam ya link nahi.
- Har sawaal: apni kahani (Bharat ke udaharan), apne numbers, apne tests, PROBLEM-STANDARD §5 ke gates aur duplicate check.
  Checkpoint, mock, contest aur team sets bhi hamare apne sawaalon se.
- Company ka koi daava nahi: kisi chapter ya sawaal par "X company me poocha gaya" nahi; sirf verified + source ke saath
  (CONTENT-FORMAT §2b). S8 ke rounds ka nakshaa aam roop me hai.
- JSON par check (§18) kisi doosri problem site ka naam ya koi link nahi dhoondhta; is file par bhi wahi grep saaf hai.

## 18. Totals (JSON `totals`) aur checks

| | |
|---|---|
| Stages | 13 |
| Modules | 60 |
| Chapters | 284 |
| Sawaal | 3,617 (L0 625 · L1 770 · L2 1,124 · L3 1,072 · L4 26) |
| Padhne ke shabd | 588,300 |
| Quiz MCQ | 1,832 |
| Dohraao + ladder chapters | 15 dohraao + 7 ladders (+ `dp-pattern-recognition`, `mixed-practice-blind-sets`) |
| Bina dsa-problem wale chapters | 11 (meta, deep dives, optional pul, ICPC format) |
| Launch v1 | 68 chapters, 920 sawaal + 78 pool = 998 |
| Checkpoint pool (totals se alag) | 418 (pehla set 251 + retake/reserve 167) |
| Contest pool (totals se alag) | ~424 |

**Ek node check ne (scratchpad script, `curriculum-check`) ye sab jaancha, sab paas:** JSON parse; root, stage, module aur
chapter ki keys bilkul tay shape me; `totals` = asli jod; slugs unique aur kebab-case; har prereq maujood aur pehle; launch
set prereqs me band; objectives 3-6; quiz 3-10; shabd 1,200-2,500 (S0-S2 1,800 tak); C++ aur Java notes khaali ya ek jaise
nahi; L4 sirf us chapter me jiska `cf_rating` 2400 tak jaata hai; har stage me L4 ≤ 10%; ladder ke levels unke label ±200 ke
andar (baaki chapters me bhi, warm-up/stretch samet); koi doosri problem site ya link nahi; S11 ke core chapters kisi
ICPC-pehle/stretch chapter par nirbhar nahi. Ye script repo me commit karke `npm run check` me jodna agla kaam hai (is
kaam me sirf ye do files likhni thi, §20).

## 19. Owner se sawaal

1. **Ginti theek hai?** 3,617 sawaal poore raaste me (review se pehle 2,977). Kam karna ho to pehle S3-S7 ke
   contest sets aur S11 ke ICPC-pehle chapters ke L3, phir S10-S11 ke ladders; S0-S2 ke L0 reps aur S4-S7 ke L1 haath garam nahi.
2. **Launch cut:** S0-S3 (920 + 78 pool = 998) theek? Ya purana cut (S4 ka ek module bhi), jiske liye
   DSA launch scope ≥ 1,060 karna hoga?
3. **Free kitna:** S0-S4 ya poora trunk S0-S7?
4. **`lesson.course` me `dsa`** jodne ki manzoori (schema + importer ka chhota kaam; launch se pehle zaroori).
5. **Editorial ki bhasha:** is track me walkthrough C++/Java me (Python sirf `[[code-tabs]]` me)? Haan ho to PREP-TRACKER
   "Faisle" me likhna; ye sample se pehle ka gate hai.
6. **CP bank:** LEARN-V2 me CP bank 2027+ hai. S9-S12 ke 1,271 sawaal, S9-S12 ka checkpoint pool aur contest pool
   isi bank se aate hain: kya W5-W6 aur CP bank ki tareekh saath khiskayein?
7. **Launch-blocking platform slices:** `course: dsa`, timed set, hidden pool, L0 validator chhoot, Java `In` starter,
   glossary toggle (§16 #1, #4, #7, #15, #16, #18). W2 blockers: stress mode, mock self-review, contest set generator.
8. **Learner-facing text me "Codeforces", "Div 2", "ICPC"** naam likhna theek hai? (Sirf lakshya aur format ke liye; koi
   sawaal ya link nahi.)
9. **`contest_pool` ka budget aur CP bank ki tareekh:** ~424 original timed-set sawaal (§10), totals se alag.
   Theek, ya kam (S3-S7 ke sets pehle kam karo)?
10. **L0 editorial 800 shabd** aur validator ki chhoot (ek approach, `### Seedha tareeka`)?
11. **Review coverage:** S1-S8 ke L1-L3 100%, L0 aur S9-S12 10% sample (~1,406 ghante poore track ke liye)? "Faisle"
    me likhna.
12. **L3/L4 ka Python reference:** `pypy` ya C++ se expected outputs (W5 se pehle)?
13. **Basics ka budget:** LEARN-V2 me Basics 650 (launch ≥ 600), ya upar wale L0 interview bank ke Easy se?
14. **JSON me naye fields:** critics ne `priority`, `statement_language`, `checkpoint_pool`, `contest_pool`,
    `problems_by_rating`, `rungs` maange the; is draft me JSON ki shape tay thi, isliye ye niyam Markdown me hain (aur pool
    ki ginti `checkpoint` text me). Generator ko JSON me chahiye to schema ka version 2 banayein?

## 20. Review notes (critics ke jo fix nahi lage, ya badal kar lage)

Teeno critics ke saare must-fix aur lagbhag saare should-fix lage hain. Jahan do critics ek hi jagah alag maang rahe the, ya
koi fix kaam ki seema se bahar tha, wahan faisla aur wajah:

1. **JSON me naye fields nahi jode** (`priority`, `contest_pool`, `statement_language`, `checkpoint_pool {first, retake}`,
   `problems_by_rating`, `rungs`, levels me `editorial_target_words`, `blocked: interactor`). Wajah: is kaam me JSON ki shape
   "bilkul isi tarah" tay thi. Jagah: priority §4 + §14 tags (aur `ladder-1900-2200` / `icpc-notebook` ke prereqs me lagu),
   statement language, rungs, editorial targets aur rating buckets §5d, pools §8/§10 aur har stage ke `checkpoint` text me,
   interactor ginti §15/§16. Owner chahe to schema v2 (§19 #14).
2. **S11 ke L4 (coverage) badle:** coverage ne constructive 19+5, advanced-dp-states 12+4, ladder-1900-2200 33+12 aur naye
   chapters me 2-3 L4 maange the. Volume aur pedagogy ne L4 (2400+) ko 2000-2200 lakshya ke bahar aur sabse mehenga bataya.
   Faisla: L4 sirf jahan chapter ka range 2400 tak (max 1), baaki L3; constructive 24 L3, advanced-dp-states 15 + 1,
   ladder-1900-2200 50 L3 aur 0 L4 (volume ne 48 + 2 kaha tha, par usi critic ka band check "range 2200 par L4" ko galti maanta
   hai, isliye 0). `mixed-practice-blind-sets` ka range 1800-2400 kiya taaki uske 2 stretch L4 band me rahein. Kul L4 108 → 26.
3. **Pedagogy ka "S11 me har chapter +2 L3 (1900-2000)" (+~50) alag se nahi joda:** S11 ke ~65 L4 → L3 badlaav hi wo entry
   rungs hain (§5c niyam: pehle 2 L3 1900-2000). Iraada pura, double ginti nahi.
4. **S10 ad-hoc:** volume ka ek chapter `adhoc-greedy-and-math-1700-1900` nahi banaya; coverage ka 3 chapter wala module
   `s10-adhoc` wahi kaam zyada gehrai se karta hai. Volume ka `counting-and-combinatorics-hard` coverage ke `advanced-counting`
   me mila (dono ke sections, ek chapter).
5. **`ladder-1700-1900`:** volume 42 (L2 4 + L3 38), pedagogy 28 (L2 8 + L3 20). Faisla 36 (L2 8 + L3 28): pedagogy ka L2
   entry, aur zyada blind volume; `s10-adhoc` ke 48 sawaal saath me.
6. **`time-complexity-big-o` me "math refresher" +2 L0 (coverage) nahi:** pedagogy ka alag chapter `math-for-complexity` (10
   sawaal, 8 MCQ) yahi kaam karta hai aur usse pehle aata hai.
7. **Master theorem `merge-sort-and-inversions` me aur amortized `disjoint-set-union` me (coverage, nice):** pedagogy ka alag
   trunk chapter `amortized-and-recurrence-analysis` laga; merge sort me sirf recurrence ki jhalak aur DSU me amortized ka
   section (pointer) rakha.
8. **S0 ki ginti:** pedagogy ne `what-is-a-program` ke 4 L0 `hello-world-in-studio` me (12 → 16) aur volume ne hello-world
   12 → 8 maanga. Dono nahi: hello-world 12 par. Wajah: pedagogy ki fading ladder me S0 starter me input pehle se padha
   hota hai, to har test me asli input hai (volume ki validator wali chinta khatam); aur sirf print wale sawaalon ki duniya 16
   ke liye bahut chhoti. `what-is-a-program` ka quiz 9 (volume), 8 nahi.
9. **Volume ka function-stub harness (`io.style: "function"`) S0-S1 me nahi:** functions S2 me sikhaye jaate hain (pedagogy
   must-fix); S0-S1 me `main` + pehle se padha input.
10. **S3 ke API drills:** pedagogy ne +17 L0 maange, volume ne L1 → L0 badalna (ginti same). Dono ka mel: har container chapter
    me 3-4 L0 (zyadatar L1 se badal kar), kul +6. Wajah: launch ki seema: S0-S3 920 + 78 pool = 998 ≤
    1,000; poore +17 se 1,011 ho jaata.
11. **Launch me `array-in-place-tricks` (coverage) aur `dohraao-array-techniques` (pedagogy) nahi:** volume ka must-fix launch
    ko S0-S3 tak laata hai (pool samet 1,000 ke andar, checkpoint par khatam). Dono chapters bane hain, v1.1 me aate hain.
12. **Machine coding aur concurrency ke dsa-problems (coverage 3 → 6) nahi:** volume ne saabit kiya ki `dsa-problem@1` ko 5
    bhasha ka deterministic reference chahiye, jo threads, RAII/GC ya multi-file mini-system me nahi ban sakta. Isliye in
    chapters ke `problems` 0; coverage ke 6 machine-coding domains 6 LLD katas (`system-design@1`) bane, concurrency ke 6 topic
    sections + hands-on + `mcq@1` set bane. Isi wajah se pedagogy ke `oop-pillars-and-design-principles` ke 4 L2 bhi dsa-problem
    nahi (C me class nahi): hands-on + 1 LLD kata.
13. **Mocks pool me nahi:** volume ne do raaste diye; mocks practice ki tarah totals me rahe (24 sawaal), sirf S8 checkpoint
    loop pool se (§8).
14. **`scripts/curriculum-check.mjs` commit aur `npm run check` me jodna (volume) nahi kiya:** is kaam me sirf `DSA-CP.md` aur
    `dsa-cp.json` likhne ki ijaazat thi. Wahi checks scratchpad script se chale (§18); commit agla slice hai.
15. **PREP-TRACKER "Faisle" me likhna** (editorial ki bhasha, review coverage, Basics budget; pedagogy aur volume) nahi kiya:
    file is kaam ke bahar hai. Ye owner ke sawaal (§19 #5, #11, #13) hain; haan aane par wahan likhna.
16. **Split ke naam:** pedagogy ne `persistent-and-merge-sort-tree` + `dynamic-segtree-and-beats`, `bipartite-matching` +
    `min-cost-flow`, aur number theory ka 2-way split (`euler-phi-and-primitive-roots`) maanga; coverage ke split lage, kyunki
    unme persistent tree ko apna chapter milta hai (CM staple), matching me Hall/König/path cover aur MCMF me Hungarian aata hai,
    aur number theory 3 hisson me (Lucas/Legendre ke saath). Primitive root ki jhalak `euler-phi-and-exponent-towers` me aur
    poora S11 `number-theory-advanced` me; FFT ke prereqs me dono.
17. **`euler-paths-and-functional-graphs` ka split:** functional graphs S10 me gaya (1700-2000 ka topic, binary lifting ke
    baad), aur dono ko 6-6 sawaal mile (10 ki jagah 12), kyunki 5 per technique bahut kam tha. Bitset wala hissa naye
    `bitset-optimization` me gaya.
18. **`scc-bridges-articulation.interview = medium` (coverage):** split ke baad `bridges-and-articulation-points` par laga
    (SCC low raha), aur uske prereqs trunk ke graphs par rakhe taaki job learner use le sake.
19. **S10 ke naye chapters me entry L2:** coverage ke counts me S10 par L4 the aur L2 nahi; S10 me ab L4 nahi (volume) aur har
    technique chapter me 2-4 L2 entry (pedagogy). Jaise `mst-advanced` L2 2 + L3 8, `extended-euclid-and-crt` L2 3 + L3 10,
    `bitset-optimization` L2 2 + L3 7, `binary-search-and-two-pointers-1800` L2 2 + L3 12. Split hue SCC/bridges ko 2 + 2 L2.
20. **`hard-interview-set`:** coverage 20 (L3 17 + L4 3), volume L4 → L3; faisla 20 L3. Naya "hard families" section S10 ke
    topics (bridges, rolling hash, BIT) ko interview roop me chhoota hai, par S10 chapters ko prereq nahi banata, taaki job
    raasta band rahe.
21. **Statement ki bhasha:** coverage (S0-S3 Hinglish, S4-S7 50% English) aur pedagogy (`reading-cp-statements` se English)
    ka mel §5d me: S3 me pehle English sawaal, S4-S7 me C-D rungs English, har ladder/checkpoint/mock English.
22. **Optional pul chapters (pedagogy) me naye sawaal nahi:** "8 sawaal C++ me dobara" ka matlab pehle ke sawaal placement se
    dobara rakhna; naye ginne se totals me double hota.
23. **`hashing-pitfalls` ko `hashing-patterns` me milana (pedagogy, optional) nahi:** must-fix ke hisaab se use
    `s4-bits-math` ke aakhir le gaye (bit manipulation ke baad), alag chapter hi theek.
24. **`treaps-and-implicit-keys` ke prereqs (coverage: "naye slugs par"):** treap kabhi `segment-tree-advanced` par nirbhar tha
    hi nahi, isliye koi badlaav nahi.
25. **`ladder-1000-1200` ka level mix badla (volume ke buckets se):** L1 18 + L2 12 (pehle L1 12 + L2 18), kyunki L2 ka band
    1200 se shuru hota hai aur ladder 1200 par khatam.
26. **Volume ka "ummeed ≈ 3,080 sawaal":** asli ginti 3,617 hai, kyunki teeno critics ke fix ek saath jude (coverage ke
    ~+330, pedagogy ke naye chapters, dohraao aur L1/L2 entry rungs, volume ke ladders aur interview patterns). Owner ki maang
    "jitni zaroori ho" thi; kam karne ka kram §19 #1 me.
