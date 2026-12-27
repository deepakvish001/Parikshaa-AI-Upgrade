# Design v7: saaf line wale dabbe, sheet wala dhaancha (27 Dec 2026)

Status: **doosra daur taiyaar, owner ki haan ka intezaar.** Product (`packages/`) ka roop abhi nahi badla (tracker 167).

Chalana: `cd docs/learn && npx serve -l 8127`, phir `http://localhost:8127/mock-v7/index.html`. Jaanch: `node docs/learn/mock-v7/tools/test.mjs` (port 8127; 593+ jaanch). Data dobara: `python3 docs/learn/mock-v7/tools/build-data.py`.

## Doosra daur (owner, 27 Dec)
| Baat | Mock me |
|---|---|
| Font sahi, bas thoda gehra, light aur dark dono me; poori website par yahi | Instrument Sans 87%, wajan 450, likhai ke rang gehre. Home par bhi yahi. Baaki do font hata diye |
| Hara nahi, poora neela; baaki rang badalte rahein | `--ok` aur saal ke khaane neele (`--g1..4`). Easy aasmani, Medium sunehra, Hard laal. Har module, topic, title ka apna rang (`.t0` se `.t7`), hara kahin nahi. Logo ka hara cursor waisa hi (lock) |
| Side bar ka button band hone par ajeeb | Ab upar ki patti ke shuru me, khula ho ya band, ek hi jagah |
| Aptitude bhi sheet | Quantitative / Reasoning / Verbal → hisse → topic → har sawaal. **Poore 800 sawaal asli**, jawab aur samjhaye hue; sahi/galat sheet me dikhta hai |
| Hero aur footer ki line; dark me neela ajeeb | "First line to final round." aur "The offer. The World Finals. Go get both." Page apne rang ka; neela sirf ICPC wale dabbe me. Dono theme me ek jaisa |
| Home ke beech me sirf kaam ka | Prep ki sheet, courses, company rounds, Core CS + Aptitude, contest + leaderboard, 14 stage, sawaal-jawab. Bento, "How long", kits, "Good places" hataye |
| Footer hamesha neeche | Chhote page par bhi |
| Naya prep ChatGPT jaisa, beech me | Khaali page, ek dabba, chaar misaal. Baat-cheet se poochhta hai aur **sach me plan banata hai** (`planner.js`), jo Board / Sheet me khulta hai |
| Contest ka leaderboard alag, global alag | Har round ka apna board (sawaal-wise minute); **Leaderboard** page sabka: rank, rating, title, khoj, "Go to me" |
| Full mock | Har page bana: problem (75 ka poora text), lesson, Study Plans (40), Mock Interview (21 company), Projects, Revision, Roadmap, Articles, Achievements, editor, Settings, Help, login, signup |

## Pehla daur
Course, prep aur Core CS ka ek sheet dhaancha (`sheet.js`); prep me Board ya Sheet; "Your prep", Sprints, Daily time, Target companies, How the plan decides hataye; Today me sirf haal; dabbe ki saaf dhaar; sawaal ke aage dash nahi; profile par saal aur purane saal ka dropdown; Core CS me sirf DBMS, CN, OS (378 sawaal); Contests aur MCQ naye.

## Product me lagate waqt
- **OOP ke 102 aur DSA concept ke 40 sawaal** Core CS se bahar ho jaayenge: jagah owner se poochni hai (salah: C++/Java aur DSA course me).
- Saal ka dropdown: aaj ka `profile-heat.tsx` 12 mahine deta hai; purane saal ke liye `learn-space.ts` ki query me saal dena hoga.
- Global leaderboard: aaj ka `LearnLeaderboard.tsx` (Achievements ke andar) apna page banega; rating contest se aati hai, dekhna hai API kitna deti hai.
- Timed test (30 sawaal) naya hai: server par sawaal chunna aur ghadi chahiye. Quick 10 aur Your mistakes aaj ke set/misses se.
- Naya prep: aaj ka `planner-ask.tsx` yahi kaam karta hai; "Your prep" wala khaana hata kar beech me lana hai.
- Workspace aur editor ka dhaancha waisa hi; sirf font, line aur rang.
- Learner, leaderboard ke naam aur number namoona hain; sawaal, plan aur statement hamare asli. Mock code nahi chalata, Submit ka nateeja namoona hai.

Fonts: Instrument Sans, JetBrains Mono (OFL). Icons: Lucide (ISC).
