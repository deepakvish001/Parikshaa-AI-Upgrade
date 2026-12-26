# Design v6: FINAL MIX `final.html` (26 Dec 2026)

Status: **chalta namoona taiyaar, owner ki haan ka intezaar.** Sirf mock; product (`packages/`) me kuch nahi badla. Owner ne reference ke
13 screenshot diye (TensorTonic) aur kaha: waisa hi saaf, premium roop, usse behtar; sirf frontend. Ye v5 ke teen idea (PR #185) ki jagah hai.

Chalana: `cd docs/learn/mock-v6 && npx serve -l 8123` (problems.json fetch hota hai, isliye `file://` se nahi). Screens: [screens/](screens/).

## Final mix (owner, 26 Dec 2026, teesri maang)
Owner: "neele ka rang, hare ka design, dono ka mix, dark me kaala background, aur unique logo." **Ab yahi canonical hai: `final.html`** (`style.css` → `work.css` → `blue.css` → `mix.css` → `final.css` → `next.css` → `fine.css`; `home.js`, `sig.js`, `account.js`, `fine.js`, `logos.js`, `icons2.js`). Hara aur neela sirf itihaas ke liye.

- **Dhaancha:** side bar, patli top bar, gol button, chat aur hafte ka board (hara). **Rang aur font:** royal blue, sunehra ishara, Plus Jakarta Sans (neela). **Dark (default):** page `#000`, card `#0c0e13`. Light bhi.
- **Logo (nauvi koshish, 26 Dec): P jo terminal hai.** Owner: "Logo P me kuch karke banao". P ka kandha `>` ki tarah mudta hai aur pair me hara cursor `_` hai, yaani terminal ka `>_`. Naam ka pehla akshar yahi nishaan hai, isliye naam hi logo hai. Files: `logo-p.svg` (rang, favicon), `logo-p-ek-rang.svg`, `logo-p-kaali-tshirt.svg`, `logo-naam-p.svg`, `logo-naam-p-ek-rang.svg`, `logo-naam-p-kaali-tshirt.svg`; banane wala `tools/logo.py`; code me `logos.js`. T-shirt `art/scene-tees.webp`. `#brand` par do aur P: Brace (`{` se bana P) aur Accepted (P ke pet me `</>` tick). Owner ne pehle ke mana kiye: P + tick, panchhi, प + P, P + `>` tile, mor pankh, Dhanush P, Bagh, `</>` + tick (iski `logo-code*` aur `logo-naam-code*` files abhi folder me hain, use nahi hoti). `>_` khud aam coding nishaan hai aur P ke logo bahut hain: launch se pehle trademark khoj zaroori.
- **Tagline:** "Get Accepted." aur "Code aisa, ki har test pass ho." Do matlab: judge ka Accepted, aur company/ICPC me chun liya jana. Badalni ho to `account.js` ka `window.TAG`. ("Walk in ready." aur "Make the exam fear you." owner ne hataye.) Web search me kisi coding platform ki ye line nahi mili; trademark khoj alag se.
- **Rang ka niyam (`final.css`, owner ke chauthe sample "Tuloza" ka idea, rang hamare):** har section, topic aur course ka ek tone `--t`; usse flat khaana `--tb`, andar ka khaana `--tb2`, text `--tx`, chuna hua `--ts`. `next.css` (teesra daur) ne rang gehre kiye (oklab), upar se halki roshni, aur page ke sir par mor pankh ka namoona. Kona 24-32 px. Text har tone par 4.5:1 se upar. Side bar me har cheez ka rangeen tile aur ginti.
- **Home (`home.js`):** hero me 3D scene (placement / ICPC ka switch), phir chalte hue khaane (goal likho, aaj ka sawaal, live contest, dry run …), "How long do you have?", teen kit, "Good places to start" (kaun ho), 14 stage.
- **Problem + compiler + Sahayak:** dhaancha aaj ke product jaisa hi, ab rang, font aur gol kone final roop ke.
- **Har page ki khaas cheez** (`sig.js`): My Prep likhte hi samajhta hai · board par metro line, har din ek station · Focus me ghadi ka ghera · Problems par 14 stage ki patti · Study Plans par "Which way should I go?" · chapter aur sheet me har sawaal ek dabba · mocks me minute ki patti · Contests me teen hafte ki line · Articles me chalta hua lekh · POTD calendar ka panna · Roadmap pahaad · Leaderboard manch · Revision bhoolne ki line · Projects naksha · Help baat-cheet · lesson par padhne ki patti.
- **Naye page (`account.js`; fields product ke `LearnAccount/LearnProfile/LearnMyAccount/LearnAchievements` se):** `login`, `signup` (likhte hi admit card bharta hai), `forgot`, `profile` (3D desk wala cover, chaar number, saal ka calendar, badges ki shelf, haal ke sawaal, rating, topics), `achievements`, `settings` + `-preferences` (theme, editor ka chalta namoona), `-devices`, `-privacy`, `-credits`, `legal`. "Preparing for" signup par sirf frontend hai: My Prep me goal bhar deta hai. Namoona learner "Dev Sharma" page par likha hai; sign out se bina login wala roop.
- **Footer:** home par bada, neeche khada 3D "Parikshaa" (`art/scene-word.webp`, akshar `tools/word-path.py` se), baaki page par ek patli line. Pankh ka aadha gola owner ke kehne par har jagah se hataya. Workspace, login aur Focus me nahi.
- **Icons:** Phosphor (MIT), teen roop: line, bhara (rangeen tile me), do-tone (`tools/build-phosphor.mjs`). **3D set 69 + 6 scene**, tone mapping Neutral, rang ab dhule nahi.
- **Upar ki patti:** app ke andar bada search (Ctrl K), streak, profile ka menu; Roadmap aur Leaderboard side bar me (pehle do jagah the).
- **Chautha daur (`fine.js`, `fine.css`; owner, 26 Dec):**
  - Home hero: goal wahin likho, teen scene (placement, ICPC, zero se), neeche asli hafte ka plan.
  - My Prep: likhte hi daayin taraf plan ka khaaka (din, ghante, calendar, topics). Board ke upar "Next up today".
  - Problem page: dhaancha wahi. Badi likhai, constraint aur example ke khaane, chapter ki patti (pichhla/agla), Accepted ka roop. Pichhla/agla `problems.json` ke chapter se hai; product me chapter ka kram API se lena hoga.
  - Projects: chhe chalte namoone (path finder, HashMap, judge, LRU, SQL, notebook), har ek ka apna page `project-<k>`. Guide abhi likhe nahi hain, page par likha hai.
  - Roadmap: ek sadak, 14 padaav, "You are here"; dabao to us stage ka khaana khulta hai. Phone par seedhi sadak.
  - Leaderboard (aapki jagah), Revision (aaj / is hafte / baad me), Help (khoj), Contests (aapke pichhle round), company cards.
- **Paanchva daur (owner, 26 Dec):** naya logo; hero me platform ki baat aur chaar number; "One eye. One arrow." (nishana, abhyaas, pariksha, andar); footer me naam ke aar-paar teer jo nishane par lagta hai, aur hum kya karte hain ki do line; company mock ka page naya; `#brand` par T-shirt aur Page kit.
- **Chhatha daur (owner: "sab perfect", bas logo aur line):** Bagh logo, naam me aankhen, nayi tagline hero, login, admit card, footer aur Brand par; pattern ab teen dhaari `///`.
- **Saatva daur (owner: logo, hero, footer, tagline aur 3D sab coding / ICPC / interview ka ho):** `</>` tick logo; hero ke teen 3D scene: Coding interview (`two_sum.cpp`, Accepted 14/14, `scene-placed`), ICPC (standings, team, gubbare A se F, `scene-icpc`), First program (`hello.py`, paanch bhashaon ki seedhi, `scene-first`; yahi login par); footer "Hello, World. Hello, World Finals." aur 3D `<Parikshaa✓>`; pattern ab chhota `</>`. Purane mana kiye logo ki files hatayin (git history me hain).
- **Aathva daur (owner: P wala logo; hero aur footer yahi, bas FAANG/MAANG ki baat jodo; baaki screen same):** P prompt logo sab jagah (nav, login, footer 3D, T-shirt, app icon). Hero: FAANG line, "FAANG, 6 months" chip, Google/Amazon/Meta/Apple/Microsoft style rounds ki patti. Footer: "Hello, World. Hello, MAANG. Hello, World Finals.", company rounds ke link, aur note ki company ke naam unke hain. Netflix ka mock hamare paas nahi hai, isliye uska naam nahi likha.
- **Lock (owner, 26 Dec):** logo = Terminal P. Hero me sirf ICPC wala 3D (`scene-icpc`); baaki do scene aur unka switch hata, `scene-placed` aur `scene-first` baaki pages par hain.
- Jaanch: `tools/test.mjs` 103/103; 42 page, 360 se 1440 tak, light aur dark: error aur side scroll nahi; likhai ka contrast 4.5:1 (badi likhai 3:1) 35 page par napa, opacity ke saath; footer, code editor aur "ho chuka" kaam is naap me nahi.

**Logo ki kanooni baat:** drawing yahin bani, kisi se li nahi. Par "kabhi issue nahi aayega" koi design apne aap nahi de sakta; launch se pehle IP India me milte-julte logo (Vienna code) ki khoj aur trademark filing owner ko karani hai.

## Naya page kaise banega
Baaki pages (Aptitude, Interview experiences, Lists, Notes, Saved code, Reports …) isi kit se. Namoona `#brand` → Page kit.
1. **Sir:** `head(naam, ek line, '3D art')`. Page ka ek rang `TN` me; usse `--t` milta hai aur baaki char rang khud bante hain.
2. **Ek khaas cheez** jo sirf us page ki ho (jaise Roadmap ki sadak), phir uske neeche list ya khaane.
3. **Khaane:** `.bx0` (saada), `.pt0` (rang wala, kholne layak), `.add0` (list ki line), `.sr0` (setting), `.fd0` (form), `.emp1` ya `.emp` (khaali haal: kya dikhega aur kaise shuru karein).
4. **Rang me likhai** `--tx`, page par `--ink`, `--ink-2`, `--ink-3`. Icon `I('naam')`, rangeen khaane me `.tl0`.
5. Naya page `tools/shots.mjs` ki list me jodo; phir test, 360 se 1440 tak aur dono theme.

## Pehle ke do roop, ek hi code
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
`articles`, `lesson-two-pointers` · `daily` · `roadmap` · `leaderboard` · `revision` · `projects` (soon) · `editor` · `help` · `brand` · `project-<k>` · account wale (upar).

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
| Account, Profile, Achievements, Sign in/up | `settings*`, `profile`, `achievements`, `login`, `signup`, `forgot` |
| Aptitude, Interview experiences, Lists, Notes, Saved code, Reports, Sahayak | **Abhi mock me nahi.** Haan ke baad isi kit me; Lists profile menu me |

## Sirf frontend se kya nahi hoga
1. **Ek se zyada prep saath:** server abhi ek hi chalta plan rakhta hai (naya purane ki jagah leta hai). Switcher ke liye API badlegi, ya pehle ek hi prep rahe.
2. **Chat ki aage ki baat** ("add graphs", topic ka level New/Some/Comfortable): `POST /planner/ask` kitna samajhta hai, jaanchna hai.
3. **DSA in Python / JavaScript:** problems in bhashaon me chalti hain, par catalog me ye do course nahi; console ya catalog se jodne honge.

## Data aur jaanch
`python3 docs/learn/mock-v6/tools/build-data.py` asli content se `data.js`, `problems.json`, `details/` banata hai. Contest aur leaderboard ka data namoona hai (page par likha).
`node tools/shots.mjs <out> <width> <dark|light>`: har page ka screenshot, console error aur side scroll. 26 Dec: 360, 390, 720, 1024, 1440 par saaf.
Company ke logo Simple Icons (CC0) se; trademark unke. "In the style of" ka note page par hai. Icons Phosphor (MIT) final me, Lucide (ISC) pehle ke do roop me; fonts Geist, Geist Mono, Plus Jakarta Sans, IBM Plex Sans, JetBrains Mono (OFL, `fonts/`).
