# Design v7: saaf line wale dabbe, sheet wala dhaancha (27 Dec 2026)

Status: **saatvaan daur taiyaar; look Dots chuna gaya, owner ki haan ka intezaar.** Product (`packages/`) ka roop abhi nahi badla (tracker 167).

Chalana: `cd docs/learn && python3 -m http.server 8127`, phir `http://localhost:8127/mock-v7/index.html`. Jaanch: `node docs/learn/mock-v7/tools/test.mjs` (port 8127; 1,149 jaanch, kareeb 40 second). Data dobara: `python3 docs/learn/mock-v7/tools/build-data.py`. Naya icon likha ho to: `node docs/learn/mock-v7/tools/build-icons.mjs`.

## Dasvaan daur: Battles (owner, 29 Dec; tracker 199)
Owner: "ye game add karna hai hamare platform per hamare hisab se", phir "Mock shuru karo". Niyam aur aage ke kadam [BATTLES.md](../BATTLES.md) me. Preview (sirf owner): <https://claude.ai/artifact/QawGEab9VXkxLDRjfSusyn>. Apni files: `battles.js`, `battles.css`.
**Doosra roop (29 Dec, owner ne LitCode ki demo video bheji: "aisa flow banao ... proper ui ux tagda ... organised").** Pehla roop form jaisa tha aur har kadam alag page. Ab ek behta hua flow, apne roop me:
| Page | Kya |
|---|---|
| `#battles` (Play) | Bada "Battle on strings", topic khud likhta badalta; ek dabaav me topic aur level; daayein chalti hui sample battle (rok sakte hain); nyota. Pehli baar aur "contest chal raha hai" bhi |
| `#battle-history`, `#battle-rules` | Purani battles aur rating; niyam. Play se alag, taaki pehli screen saaf rahe |
| `#battle-find`, `#battle-friend`, `#battle-invite` | Poori screen ka ek manch: neela hissa tum, narangi saamne wala, beech me ghadi. Phone par upar-neeche. Dhoondhna, link, nyota, "Opponent found" aur 5 se ginti sab isi par |
| `#battle-live` | Maidaan: upar dono ki patti (har khaana ek test) aur "You lead by 1". Galat submit par 30 second band. Net jaana, haar maanna, 6 tayyar vaakya. Reload par wahin se |
| Ant ka pal | Wahi manch: jeetne wala hissa phailta hai, "You won", rating; phir nateeja, rematch ya apna code |
| `#battle-end-…` | Minute ke hisaab se dono ki koshishein, rating, coins, code ki adla-badli (dono ki haan se), editorial, report |

Dashed patti "Only in this preview" product ka hissa nahi: usse har haalat turant dikhti hai. Saamne wala likha hua hai, verdict namoona hai (har naye code par 6, 13, phir 18 test).

## Nauvaan daur: Labs (owner, 29 Dec: "Mock shuru karo"; tracker 198, plan [DATA-LABS.md](../DATA-LABS.md) DL0)
Owner ka link: <https://claude.ai/artifact/1r5F5Z5JijSLrMgTPFKPxi> (sirf Labs ki screen). Poora mock (Projects aur Labs saath) isi folder me hai.

Side bar me **Labs**. Teen screen:
| Page | Kya |
|---|---|
| `#labs` | Upar pehla lab, uski asli table ke saath. Neeche grid: 7 vishay, 5 level, 19 track, 30 lab. Bhara hua = pehle teen track; tooti line = baad me. Track dabao to uske skill aur lab |
| `#nb-mandi` | "Mandi prices": baayein 10 activity (6 me variable, 1 me number, 3 me chunna), Data aur Variables ke tab; daayein pehle shuru wala card, phir notebook, aakhir me nateeja |
| Phone | Tasks aur Notebook alag; likhne ke liye laptop ki salah |

- **Code mock me nahi chalta.** Har activity ke neeche "Preview, put in" se sahi jawab ya aam galti daalo. Un sab ke nateeje, error aur Check ke sandesh **asli pandas 3.1.2** se nikle hain: `tools/build-lab.py` → `labs-run.js`. Haath se wahi jawab likho to bhi chalta hai; kuch aur likho to page saaf bolta hai ki yeh preview hai.
- Dekhne layak: activity 2 me "Mandi names by hand". Apni table par sahi, chhupi doosri table par galat, isliye pakda jaata hai.
- Hint teen, phir "Show the answer"; wo activity "with help" gini jaati hai.
- Mandi ke naam asli, daam banaye hue. DataWars ka text, data ya chitra nahi.
- Product me chahiye: DL1 (notebook ka band frame, size aur phone ki naap), DL2 (jaanch ka engine), chart matplotlib se.

## Aathvaan daur: Projects (owner, 29 Dec: "Mock shuru karo"; tracker 197)
Plan: [PROJECTS-PLAN.md](../PROJECTS-PLAN.md). Preview (owner ka, private): https://claude.ai/artifact/E3cgzecNXW2X9yAkQcceJL. Side bar me **Projects** ab Problems ke neeche.
| Page | Kya |
|---|---|
| `#projects` | 30 project ke card (Build 12, Fix 9, Design 4, AI 5), kism, level, khoj, "Not solved yet"; chalta hua run upar; purane 9 "On your own laptop" me |
| `#j-seat-hold` | About, Leaderboard (bina AI aur AI ke saath alag), mere runs, "interview me poocha?" |
| Start | Samay, bhasha, "do not ask again"; phir pehli baar 4 kadam ka tour |
| `#work-seat-hold` | Files (3 band, 1 khuli), README, code, Changes; Run (6 checks, har ek ki request aur jawab), Requests (apni kahani khud banao), Log, Points; ghadi, +15 teen baar; Sahayak: Ask aur Hints |
| `#run-seat-hold` | Points hisson me, teen sawaal samjhane ke, hamara jawab, kaise kaam kiya, profile ki line |

**Sach me chalta hai:** learner ka `seats.js` ek Worker me chalkar 13 checks se guzarta hai (6 dikhte, 7 chhupe), ek saath aayi requests aur restart samet; na rukne wala code 2 second me rukta hai. Khaali code 0, Sahayak ke chaar badlaav 30, 60, 85, 100: pehla lagbhag sahi hai aur chhupa check use pakadta hai. **Namoona:** Sahayak ke jawab likhe hue hain, board ke naam banaye hue, Python band, baaki 29 project ke sirf card aur page. `proj.js`, `proj-data.js`.

## Saatvaan daur: Work with AI (owner, 28 Dec; tracker 174)
Owner: "'AI ke saath kaam' wala hissa ... start with new mock design". Side bar me **Work with AI**; mock-v3 ka purana hissa ab sirf itihaas.
| Page | Kya |
|---|---|
| `#with-ai` | Bina AI aur AI ke saath ka saboot aamne-saamne (koi score nahi); aaj ka drill seedha yahin se; labs; course |
| `#drill` | Roz 3, kul 6. Line dhoondho → aisa input do jispar AI ka code galat ho → line theek karo. **Code sach me chalta hai**; sawaal ka apna example galti nahi pakadta, isliye input khud sochna padta hai |
| `#lab-canteen` | 3 bug report → `PLAN.md` (jab tak har ticket ki shart me example na ho, AI nahi khulta) → AI ke sujhaav, haan / na ke saath wajah → 9 test, page me asli → teen sawaal, AI band → nateeja aur agli aadat. AI ka pehla sujhaav lagbhag sahi hota hai, poora nahi |
| `#read-code` | Kisi aur ka 27 line ka Java; 4 sawaal, ek me line par dabana |
| `#ai-course`, `#l-…` | 6 folder, 18 chhote lesson |
| `#ai-report` | 30 din: har khaana ek asli baar, dabao to saboot. Sirf learner ke liye |
| `#ai-interview` | Do round: bina AI, AI ke saath; pichhle round ki ghadi |

Mock me AI ke jawab likhe hue hain (page par "Sample answers"). Product me chahiye: lab ka apna alag dabba (sandbox) aur test, saste model ki had (din / plan ke hisaab se), har request ka record, drill ka judge, aur insaan ki sample jaanch. Do lab (`Hostel Bus` waghairah) sirf naam hain. Company-wise "AI chalta hai ya nahi" (AE9) nahi dala: pehle pakke source chahiye.

## Chhatha daur (owner, 28 Dec)
| Baat | Mock me |
|---|---|
| Hero, footer, login, signup: kuch alag, cool pehla asar | Teen look dikhaye the (Flow, Dots, Blocks). **Owner ne Dots chuna (28 Dec)**, baaki do aur switch hata diye. `looks.js`: 6,453 bindu, har ek asli problem. Roop (28 Dec, saaf kiye): **code ka editor** ("Write the first line"), **DSA ka tree** jisme jadh se patte tak raasta hara, **trophy** ("Reach the final round"), aur **logo** ("See it Accepted"). Footer me naam, jo mouse se hatta hai. Footer ab theme ke saath badalta hai, aur light mode ke apne gehre rang hain. WebGL, koi library nahi; rokne ka button; "kam harkat" me thehra; screen se bahar ho to ruk jaata hai |
| Prep: kai plan, chuno, naya banao | **My Prep** ab sab plan ka page: har ek ka hafto wala chart, din, agla sawaal, Rename, Delete. Prep ke naam par dabao to wahin se doosra plan. Har plan ki apni tareekh, Adjust aur history |
| Board aur behtar | Upar sab hafte ki patti. Har din ka samay aur progress. Ho chuka sawaal patli hari patti; baaki rang wala card. Card **kheench kar** doosre din, ya "Move" button se (phone, keyboard). Khaali din patle. Status bhi naye roop me |
| Logo: P me tick, abhi ke font me, vector | `logo/*.svg` (rang, ek rang, safed, naam ke saath, app icon). P ka **paanv** hi tick hai. Naam Instrument Sans ke path se (OFL, logo me theek). Poori site par laga |

### Logo: kya dekha, kya nahi
- Web khoj me P + tick wala koi jaana-pehchana brand nahi mila. US me ek arzi (98909062, Dec 2024) hai jisme tick P ke **gol hisse ko kaat kar** jaata hai; isliye hamara tick gol hisse ko chhoota bhi nahi.
- Register seedhe nahi khule (is machine ka network), isliye yeh **kanooni manzoori nahi hai**. Banne se pehle owner ya vakeel IP India par Vienna code (tick) aur class 9, 41, 42 me dekhe.
- Naam par dhyaan: khoj me class 41 me **"PARIKSHA DESK"** (5127200) registered dikha. "Parikshaa" naam ke liye vakeel se poochna zaroori.

## Paanchva daur (owner, 28 Dec)
| Baat | Mock me |
|---|---|
| Hero aur footer ki image achhi nahi; animated aur colourful | Koi image nahi. Rangeen 3D blocks jin par **asli algorithm live chalta hai** (`blocks.js`, sirf canvas, koi library nahi): Graph search (learner raasta chal kar jhande tak), Sorting (har kataar ek array), Dynamic programming. Click karo to wahin se search shuru; mouse par block uthte hain. Footer me PARIKSHAA blocks se likha, rang behte hue. Rokne ka button; "kam harkat" wale ko thehra hua; screen se bahar ho to ruk jaata hai |
| Login / signup ka 3D | Login: rangeen pahaad, chaar learner jhande tak koodte hue. Signup: ek-ek block upar se girkar pahaad banta hai |
| Code editor khada: baayein code, daayein Input aur Output | Editor page: code poori oonchai, daayein upar Input, neeche Output aur Run |
| Folder side bar me ho to daayein padhne ka content; menu aaye to sheet | **Read / Practise.** Page Read me khulta hai: baayein folder, daayein lesson (parts ke saath), problem ka statement, ya Core CS / Aptitude ke samjhaye hue sawaal. Back ya Practise dabao to menu aur sheet, wahi folder khula. Chuna hua tareeka yaad rehta hai (`reader.js`) |
| Home aur behtar | "Life happens. The plan moves.": chhutti, exam ya lambe weekend par plan khud khisakta dikhta hai |

## Chautha daur (owner, 27 Dec)
Sirf yeh paanch cheezein badli; baaki sab final hai.
| Baat | Mock me |
|---|---|
| Hero poori screen, pehli nazar me best; image kaam ki na ho to hatao | 3D image hata di. Badi ek line, aur ek editor jo khud likhta hai: Line one, Two pointers, Graphs, Dynamic programming, Final round (`hero.js`). Hamare asli sawaal; rok sakte hain, kisi padaav par ja sakte hain. "Kam harkat" wale ko thehra hua |
| Prep: har din ka samay, weekday / weekend alag, chhutti, exam, plan khiske, history | Naye prep me **Time** (weekday, weekend, ya har din alag) aur **Days off**. Prep par **Adjust**: Holidays, Exams, More time, Daily time. Badalne se pehle dikhta hai kitne sawaal hilenge aur aakhri din kya hoga. "Move my last day" ya "Keep my last day". **History** me har badlav, aur aakhri badlav Undo. Hisaab sach me hota hai (`prep.js`) |
| Folder side bar me, folder ke andar folder, line ke saath, back se menu, sab band | Folder wale har page par (courses, plans, prep ki sheet, Core CS, Aptitude, lesson, Roadmap) side bar ki jagah folder. Back se menu. Sheet ke folder band; ek kholo to baaki band. Side bar band karo to folder page ke andar (purana tareeka): dono dekh sakte hain. Bhasha ke course me ab chapter ke andar ke folder bhi |
| Problem page scroll ho to daayan hissa sthir | Problems ki list par daayan khaana ruka rehta hai aur poora dikhta hai. Sawaal ke page par code pehle se sthir hai |
| Login / signup best karo | Naya 3D: poora saal hare khaanon ki seedhi, learner chadhte hue, upar jhanda. Signup par pehla khaana. Password dikhana, Google ka logo |

## Teesra daur (owner, 27 Dec)
| Baat | Mock me |
|---|---|
| Poori website rangeen; neela mukhya, jahan jo rang theek | Neela = button, link, khula hua. **Hara = ho gaya, Easy, sahi, On track aur GitHub jaisa saal.** Har topic, module aur side bar ke icon ka apna rang (`.t0` se `.t8`; likhai `--t`, bharaai `--f`). Doosre daur ka "hara kahin nahi" hat gaya |
| Problems, Study Plans, Articles, Mock, Revision, Roadmap, Projects aur achhe | Rang wale card, 3D chitra, asli ginti. Problems: 6,453 me topic, bhasha, status, level se chhaantna. Articles: 120 asli lesson, chitra ke saath. Roadmap: 14 stage, folder se |
| Python from zero ka naya 3D logo | Neela "Py" tile, peela saanp (`mock-v6/tools/art.html` se bana) |
| Problem page pehle jaisa hi, sab details | Poora alag page (`work.js`): upar timer, Problem / Code / Sahayak kholna-band karna, pehla / agla; Problem, Editorial, Discussion, Submissions, My note; code ke rang, 4 file, bhasha, size; Testcase, Result, Tests; Guide me, Run, Submit; beech ki lakeer kheenchna. 785 problem ka poora text, 75 ki editorial |
| Today: kya karna hai, kya kar raha tha | "You were solving" + Continue, aaj ke kaam, dobara dekhne wale, hafta, agla contest, chhota extra |
| Prep ke sawaalon me custom bhi | Goal, Date, Time, Days: taiyaar chunav aur **apna likho**. Baat-cheet me bhi "Custom" |
| Sheet ko aur refine; daayin taraf ka hatao; column; folder baayein | Baayein folder, poori chaudai ki table: number, topic, level, rating, time, lesson + editorial, note, revise, done on. **Columns** se chuno. Ek jaise column khud chhup jaate hain. Folder ki patti par apni progress |
| Prep ke Board aur Sheet me sab match | Ek hi khoj, status, level, Revise, Random; har card par wahi tick, lesson, note, revise. Board me yeh hafta aur agla hafta |
| Khaali jagah na rahe | Side bar, table aur card poori chaudai lete hain; prep me do hafte ek saath |
| Login / signup alag page | Bina side bar ke, apna 3D chitra |
| Sahayak AI, khule-band, page khud adjust | Daayin taraf ka khaana (`ai.js`), har page par; page ki chaudai usi waqt simat jaati hai (container query). Isi page ke hisaab se sawaal; problem par asli hint |
| Home, hero, footer tagda | Bada "First line to final round.", neecha manch: ICPC scene, chalta code, round ka board. Footer neela, 3D naam |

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
- Sahayak abhi sirf problem par hai; har page par laane ke liye server ko page ka haal (lesson, plan) bhejna hoga. Mock ke jawab likhe hue hain.
- Kai prep: server par ek se zyada plan pehle se hain ya nahi, dekhna hai; "khula hua" plan aur haath se khiskana (tareekh badalna) API me chahiye.
- Read: lesson sirf S0 se S5 tak hain (120). Python / Java / JS ke apne chapter, trees, graphs, DP aur poore Core CS / Aptitude ke lesson likhne hain; tab tak statement aur samjhaye hue sawaal.
- Dots: product me alag chunk me, pehle text dikhe phir bindu. WebGL na ho to canvas chhup jaata hai, text aur rang wala background rehta hai.
- Adjust: server par har din ka samay, chhutti ke din aur plan ki history rakhni hogi (aaj planner sirf `mins` aur `days` jaanta hai). Undo ke liye purani tareekhein bhi.
- Folder ab ek hi jagah se side bar aur sheet dono me khulte hain; product me side bar ko page se folder lena hoga.
- Apna goal (jaise "GATE CSE") mock me sirf naam badalta hai, topic DSA ke hi aate hain. Product me Core CS aur Aptitude bhi plan me aane chahiye.
- Sheet ka "Done on", column ka chunav aur Board ke naye button (note, lesson) server/preference me rakhne honge.
- Learner, leaderboard ke naam aur number namoona hain; sawaal, plan aur statement hamare asli. Mock code nahi chalata, Submit ka nateeja namoona hai.

Fonts: Instrument Sans, JetBrains Mono (OFL). Icons: Lucide (ISC).
