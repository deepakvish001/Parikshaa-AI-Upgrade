# Design v6: do roop, owner ek chunega (26 Dec 2026)

Status: **chalta namoona taiyaar, owner ki haan ka intezaar.** Sirf mock; product (`packages/`) me kuch nahi badla. Owner ne reference ke
13 screenshot diye (TensorTonic) aur kaha: waisa hi saaf, premium roop, usse behtar; sirf frontend. Ye v5 ke teen idea (PR #185) ki jagah hai.

Chalana: `cd docs/learn/mock-v6 && npx serve -l 8123` (problems.json fetch hota hai, isliye `file://` se nahi). Screens: [screens/](screens/).

## Do roop, ek hi code
| | Hara (`index.html`) | Neela (`blue.html`) |
|---|---|---|
| Reference | TensorTonic | Solv (owner, 26 Dec 2026, doosri maang) |
| Dhaancha | Side bar + patli top bar | Side bar nahi; upar menu, "More", har page par neela band |
| Default theme | Kaala (light bhi) | Light (navy dark bhi) |
| Font | Geist | Plus Jakarta Sans |
| Logo | P + tick, hara | Wahi mark neele/safed tile me |
| Home | Bada headline + board | Hero + phone, languages, courses, plan aur mocks, chapters ki table, FAQ |

Page, data aur kaam dono me ek: `app.js`, `content.js`, `planner.js`. Neela: `blue.css` + `blue.js`.

**Owner ke niyam (26 Dec, doosri maang), dono me lage:**
1. Har chapter, article, language aur topic ka alag rangeen cover: 12 rang + 100 se zyada drawings (`diagrams.js`); ek module me wahi drawing dobara nahi (`tools/test.mjs` jaanchta hai). 3D icons ab 54.
2. **Problem + compiler + Sahayak ek page par, aur Code editor: aaj ke product jaise hi** (`work.css`; `LearnWorkspace.tsx`, `LearnIde.tsx` se). Haan ke baad bhi in dono ka dhaancha nahi badlega.
3. Problems ki list seekhne ke kram me: pehle program ("Namaste board", hamara Hello world) se, chapter-chapter, aasaan se mushkil; 50 per page, numbered pages (130). Filters aur rating se sort alag.

## Kya reference se, kya hamara
- **Reference se:** kaale-grey parat, 216 px side bar + patli top bar, rangeen halke cards, topic pills, "What are you preparing for?" wala chat, hafte ka board.
- **Hamara:** logo, 3D icons (54, `tools/art.html` me three.js se bane), chapter ki drawings (`diagrams.js`), saare shabd, data. Dolphin, unke icons ya text kahin nahi.
- **Accent:** hara `#2CCF78` hamara purana `--tick` ("pass") rang hai. `#brand` page par neela (aaj ka) aur sunehra bhi chalte hain, aur logo ke do roop (A: P + tick, B: udta tick).

## Pages (hash)
`home` · `my-prep` (chat → plan → board → Focus) · `problems` (6,453 asli problems, search aur filter) · `study-plans` · `cpp`, `java` … (bhasha) ·
`dsa-cpp` … · `cp` · `plan-<slug>` · `ch-<slug>` · `p-<slug>` (workspace; ~785 ka poora statement) · `interview`, `mock-<slug>` · `contests` ·
`articles`, `lesson-two-pointers` · `daily` · `roadmap` · `leaderboard` · `revision` · `projects` (soon) · `editor` · `help` · `brand`.

**Focus:** top bar ka switch. On: side bar, menus aur baaki pages band; sirf aaj ka kaam, timer aur us prep ka problem. Kabhi bhi off.

## Aaj ke screens nayi jagah
| Aaj | v6 me |
|---|---|
| Today, My plan | My Prep (Focus on ho to Today) |
| Practice, DSA sheet, SQL | Problems (filters), Study Plans ki sheets |
| Courses, Study plans, Core CS | Study Plans (DBMS, CN, OS: "Coming soon", owner ke kehne par; 520 sawaal content me pehle se hain) |
| Roadmaps, Achievements/leaderboard | Top bar: Roadmap, Leaderboard |
| Companies, Mock interview | Mock Interview (company / role) |
| Contests, Problem of the day, Revision, Blog, Code editor, Help | Apni jagah, naye roop me |
| Aptitude, Interview experiences, Lists, Notes, Saved code, Reports, Account, Sahayak | **Abhi mock me nahi.** Haan ke baad isi kit me; Account aur Lists profile menu me |

## Sirf frontend se kya nahi hoga
1. **Ek se zyada prep saath:** server abhi ek hi chalta plan rakhta hai (naya purane ki jagah leta hai). Switcher ke liye API badlegi, ya pehle ek hi prep rahe.
2. **Chat ki aage ki baat** ("add graphs", topic ka level New/Some/Comfortable): `POST /planner/ask` kitna samajhta hai, jaanchna hai.
3. **DSA in Python / JavaScript:** problems in bhashaon me chalti hain, par catalog me ye do course nahi; console ya catalog se jodne honge.

## Data aur jaanch
`python3 docs/learn/mock-v6/tools/build-data.py` asli content se `data.js`, `problems.json`, `details/` banata hai. Contest aur leaderboard ka data namoona hai (page par likha).
`node tools/shots.mjs <out> <width> <dark|light>`: har page ka screenshot, console error aur side scroll. 26 Dec: 360, 390, 720, 1024, 1440 par saaf.
Company ke logo Simple Icons (CC0) se; trademark unke. "In the style of" ka note page par hai. Icons Lucide (ISC); fonts Geist, Geist Mono, Plus Jakarta Sans, IBM Plex Sans, JetBrains Mono (OFL, `fonts/`).
