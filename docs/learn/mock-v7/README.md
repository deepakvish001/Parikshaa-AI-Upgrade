# Design v7: saaf line wale dabbe, sheet wala dhaancha (27 Dec 2026)

Status: **chalta mock taiyaar, owner ki haan ka intezaar.** Product (`packages/`) me abhi kuch nahi badla (tracker 167).

Chalana: `cd docs/learn && npx serve -l 8127`, phir `http://localhost:8127/mock-v7/index.html`. Jaanch: `node docs/learn/mock-v7/tools/test.mjs` (port 8127). Data dobara: `python3 docs/learn/mock-v7/tools/build-data.py`.

## Owner ne kya kaha, mock me kya hai
| Baat | Mock me |
|---|---|
| Course aur prep screenshot wale sheet jaise | `sheet.js`: ek hi dhaancha course, prep aur Core CS ka. Module → chapter → sawaal; tick, lesson, solve, note, revise, level, samay; khoj, filter, hafte se, Revision, Random, Jump to |
| Prep ek view aur ek sheet, jo pasand aaye | My Prep par **Board / Sheet**; pasand yaad rehti hai |
| "Your prep" hatao; Sprints, Daily time, Target companies, How the plan decides hatao | Naya prep = sirf ek dabba. Prep page par ye kuch nahi |
| Side bar upar se khule aur band ho | Naam ke bagal ka button. Band hone par patli patti: icon ke neeche naam |
| Home waisa hi, sirf hero aur footer | `mock-v6/home-v7.*`: purane home par ek parat. Neela hero, nayi line. Teen line, neeche 1/2/3 se |
| Dabbe ki line alag aur saaf | Page `#000`, dabba `#0b0c0e`, dhaar `#2c3038`, andar ki line `#1f2228` |
| Today me sirf haal | Aaj kitna hua, streak, bache din, aaj ke sawaal |
| Sawaal ke aage dash nahi | Problems me khaali jagah, solve hone par hara tick; sheet me khaali khaana |
| Font lamba, patla, saaf | Instrument Sans (87% chaudai). Do aur: Figtree, Geist (neeche "Font") |
| Profile par GitHub jaisa saal | 365 din, paanch hare; dropdown: Last 12 months, phir har saal join karne tak |
| Core CS me sirf teen vishay | DBMS, Computer Networks, Operating Systems; SQL (concept) DBMS ke andar. 378 asli sawaal |
| Aptitude aur MCQ naye | Teen raaste (Quick 10, Timed test, Your mistakes), topic ki table. MCQ: sawaal + number ki patti + ghadi, A-D keys, samjhaya hua jawab, nateeja |
| Contests naya | Agla round aur ulti ginti, Upcoming/Past, rating; round ka page (niyam ya standings) |

## Product me lagate waqt
- **OOP ke 102 aur DSA concept ke 40 sawaal** Core CS se bahar ho jaayenge: jagah owner se poochni hai (salah: C++/Java aur DSA course me).
- Saal ka dropdown: aaj ka `profile-heat.tsx` 12 mahine deta hai; purane saal ke liye `learn-space.ts` ki query me saal dena hoga.
- Sheet ka "Note" aur "Revise" aaj ke notes aur revision se judega; naya kuch store nahi.
- Timed test (30 sawaal) naya hai: server par sawaal chunna aur ghadi chahiye. Quick 10 aur Your mistakes aaj ke set/misses se.
- Workspace, lesson aur code editor ka dhaancha waisa hi; sirf font aur line.
- Learner aur uske number namoona hain; sawaal hamare asli.

Fonts: Instrument Sans, Figtree, Geist, JetBrains Mono (sab OFL). Icons: Lucide (ISC).
