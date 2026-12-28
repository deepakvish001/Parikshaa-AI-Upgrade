# ML Problems, Web Problems aur Code Studio: build ka record (28 Dec 2026)

Coordinator: `session_01MiRzQ7W2DTsxgVom3je2T6`, branch `deepakvish001/funny-planck-xvzfkp`, PR #210.
Naya session yahin se uthaye.

## Owner ne kya kaha (28 Dec 2026)

- ML ke 1,163 problems (M0–M14, [ML-AI-PLAN.md](ML-AI-PLAN.md)) ek saath, kai parallel sessions me; har problem me visualization.
- Code Studio ka pehla hissa (files, live preview, HTML/CSS/JS ki jaanch) parallel, phir live.
- Teen alag pages, ek hi design: aaj ka "Problems" → **DSA Problems**, naya **ML Problems**, naya **Web Problems**.
- Limit poori use karo; quality premium; chhota topic bhi na chhoote; kram M0 se M14.
- Diye hue 8 screenshot (TensorTonic) sirf page ke dhaanche ke liye hain: statement, formula, visualization, examples, hints,
  requirements, constraints, daayein editor aur test cases. Unke sawaal, vaakya, numbers, examples, visual aur roop nahi lene.

## Design (sab lanes ka saanjha niyam)

1. **Content**: folder `content/launch/M0`…`M14`, `<chapter>/problems/<slug>`; source `/tmp/ck` (repo me nahi);
   15 track `language-tracks.json` me (`family: ml`, `library: numpy`, prefix `ml-`, 111 chapter).
   Brief `docs/content/SESSION-BRIEF-ML.md`.
2. **Visualization = data, code nahi.** Writer `=== viz` me Python likhta hai jo frames banata hai; build use chala kar JSON
   (`parikshaa.visual/scene@1`) item ke `visuals` me rakhta hai; web usi ek renderer se dikhata hai (Play, slider, chunaav, table view,
   alt). Koi script learner ke browser me content se nahi chalti.
3. **scene@1**: `controls` (0–2: slider ya choices), `scenes` (har control ke mel par frames), har frame me `layers`:
   `plot` (line, area, points, arrows, segments, contour), `cells` (matrix/heatmap), `bars`, `graph` (nodes, edges), aur `caption` (en, hg).
4. **Pages**: `practice` = DSA Problems; `ml` = ML Problems; `web` = Web Problems. Teeno ek hi list component par.
5. **Web problem**: kai files + tests; preview alag origin wale sandboxed iframe me; submit ki jaanch server par.

## Lanes

| Lane | Session | Branch | Haal (28 Dec, 12:40 UTC) |
|---|---|---|---|
| V scene player + maths | `session_01MiRzQ5EjeJvsZsj235Z6Pn` | `claude/ml-lane-scene` | juda (migration 0122) |
| P teen pages, family, import M0–M14 | `session_01MiRzQ6gQGLyvxzJ5rAkbXA` | `claude/ml-lane-pages` | juda (migration 0123) |
| S Code Studio part 1 + 10 web problems | `session_01MiRzQ4p8Z6jcDEUz95EJUi` | `claude/web-lane-studio` | juda (migration 0124); poore tests ka nateeja baaki |
| M0 (35) | `session_01MiRzQ5VcbhYbgYo2WsTWVG` | `claude/ml-m0` | poora, juda |
| M1 (56) | `session_01MiRzQ5HeXHm1VhhJR8fcmp` | `claude/ml-m1` | likha; quality jaanch me |
| M2 (60) | `session_01MiRzQ7CEe5UPBBM92QZFwo` | `claude/ml-m2` | likha; quality jaanch me |
| M3a (41) | `session_01MiRzQ7scz7vMnjPsXGi2Rj` | `claude/ml-m3a` | poora, juda |
| M3b (29) | `session_01MiRzQ8eJKEzkrsvH5z8ZJ3` | `claude/ml-m3b` | poora, juda |
| M4a (40) | `session_01MiRzQ7iaGfFMuLDf545ar4` | `claude/ml-m4a` | poora, juda |
| M4b (29) | `session_01MiRzQ7ZeVJKRBvrziDeZ31` | `claude/ml-m4b` | poora, juda |
| M5a (42) | `session_01MiRzQ578kKzQrs1dm7tHYg` | `claude/ml-m5a` | likha; quality jaanch me |
| M5b (27) | `session_01MiRzQ5parkPd4CLUexuiyW` | `claude/ml-m5b` | poora, juda |
| M6a (32) | `session_01MiRzQ9PKBrNFEYVbV2ZjfZ` | `claude/ml-m6a` | likha; quality jaanch me |
| M6b (30) | `session_01MiRzQ8kricp7rW6oYpjUac` | `claude/ml-m6b` | poora, juda |
| M6c (27) | `session_01MiRzQ84XpQZTwmmCcczMkP` | `claude/ml-m6c` | poora, juda |
| M7a (29) | `session_01MiRzQ5UXcNqD5pAeP9mqMP` | `claude/ml-m7a` | poora, juda |
| M7b (41) | `session_01MiRzQ92N7Tb8or74isgRbd` | `claude/ml-m7b` | likha; quality jaanch me |
| M8a (40) | `session_01MiRzQ6ezgLQKY7kUwtHBx8` | `claude/ml-m8a` | likha; quality jaanch me |
| M8b (43) | `session_01MiRzQ4kVmvYiT65Sj5whsL` | `claude/ml-m8b` | likha; quality jaanch me |
| M9a (40) | `session_01MiRzQ7Dhwb7zA42JPi1ers` | `claude/ml-m9a` | likha; quality jaanch me |
| M9b (37) | `session_01MiRzQ5W9buCz4re8SDrAQC` | `claude/ml-m9b` | likha; quality jaanch me |
| M10a (36) | `session_01MiRzQ7rD9aGVjnx2bb2ecg` | `claude/ml-m10a` | poora, juda |
| M10b (30) | `session_01MiRzQ9XaY22SJXZt6VUhb4` | `claude/ml-m10b` | poora, juda |
| M11a (44) | `session_01MiRzQ4tkMuBYe961fAGfzN` | `claude/ml-m11a` | likha; quality jaanch me |
| M11b (31) | `session_01MiRzQ97784ZhL3fobskwJv` | `claude/ml-m11b` | likha; quality jaanch me |
| M11c (31) | `session_01MiRzQ8G7LAr38ujuhpzaA8` | `claude/ml-m11c` | poora, juda |
| M12a (40) | `session_01MiRzQ6985aFk5wqqSKWPXe` | `claude/ml-m12a` | poora, juda |
| M12b (53) | `session_01MiRzQ6jxb5rtffKkR83Ksy` | `claude/ml-m12b` | likha; quality jaanch me |
| M13a (36) | `session_01MiRzQ8RNSR8YPKCaaLWbVZ` | `claude/ml-m13a` | likha; quality jaanch me |
| M13b (48) | `session_01MiRzQ58Xb5PZUakcQ9mwe4` | `claude/ml-m13b` | likha; quality jaanch me |
| M14a (69) | `session_01MiRzQ7Jrkt1Fk8n4g93wGy` | `claude/ml-m14a` | chal raha |
| M14b (67) | `session_01MiRzQ6fLXWwPG5zJCf5EV5` | `claude/ml-m14b` | likha; quality jaanch me |

Seam (commit `3e2006a15`): `language-tracks.json` me 15 track, `packages/core/src/scene.ts`, `docs/content/tools/scene_kit.py`, `=== viz`,
`docs/content/SESSION-BRIEF-ML.md`, `docs/content/compact-example-ml.txt` (gate se PASS).

## Web content lanes (230 problems, W0–W3; 10 Lane S ke bane hue hain)

Brief `docs/content/SESSION-BRIEF-WEB.md`; cards `docs/content/curriculum/language-tracks.json`. Har lane sirf apne chapter ke folder chhooti hai.

| Lane | Chapters | Naye |
|---|---|---|
| `web-a` | web-first-page, web-text-and-headings, web-links-and-lists (W0) | 24 |
| `web-b` | web-images-and-media, web-tables, web-forms-and-labels (W0) | 21 |
| `web-c` | web-form-rules, web-landmarks-and-meaning (W0), web-styled-forms-and-tables (W1) | 19 |
| `web-d` | web-selectors-and-cascade, web-box-model (W1) | 19 |
| `web-e` | web-colours-and-type, web-units-and-variables (W1) | 17 |
| `web-f` | web-flex-rows, web-position-and-pseudo (W1) | 18 |
| `web-g` | web-grid-and-breakpoints, web-responsive-pages (W1) | 20 |
| `web-h` | web-states-and-motion (W1), web-time-and-waiting, web-kept-state (W2) | 17 |
| `web-i` | web-finding-and-changing, web-clicks-and-state, web-reading-inputs (W2) | 22 |
| `web-j` | web-lists-from-data, web-event-flow, web-forms-in-script (W2) | 21 |
| `web-k` | W3 poora: dialogs, tabs, menus, choosers, messages, moving things | 22 |

Branch `claude/web-<lane ka akshar>`. Sessions (28 Dec, 13:52 UTC se): A `session_01MiRzQ92qeH4RDfiq3VCj5J` · B `session_01MiRzQ8yiNNwYRonv4qZAXD` · C `session_01MiRzQ6emYR9QENQQYcN5v8` · D `session_01MiRzQ6ewxFwK37n22HXywF` · E `session_01MiRzQ6DuaAkoiiUQnED1W7` · F `session_01MiRzQ7QmD3tczMZDLZW6UK` · G `session_01MiRzQ8dCqBWVc7UarZKuSy` · H `session_01MiRzQ8qV2Sh6gkXo8F8cjU` · I `session_01MiRzQ7FAju5Fe8m95THUVR` · J `session_01MiRzQ5jhRUQ1CqmysCvqE6` · K `session_01MiRzQ9NTbKNQeqhakYPypD`.

## Jodte waqt ki jaanch (lanes ke messages se)

- `node scripts/content-tolerance.mjs --write content/launch/M*` (6 decimal ke saath 0.000001 sahi jawab ko fail kar deta tha), phir poora gate dobara.
- Purane live problems me bhi 5 aise hain (CLASSICS 2, S9 2, S12 1): naya version aur import chahiye. (Script ka pehla niyam galat tha, exact jawab bhi chaude karta tha; 28 Dec 13:25 UTC ko theek.)
- Pictures asli player me dekhni hain: M0 ke `ml-two-papers-tiny-boxes`, `ml-why-the-tables-refuse`, `ml-canteen-coins-three-sums`, `ml-tiny-daily-gain-kept`.
- `patterns` hal se pehle na dikhe ("bug dhoondo" ka jawab khul jata hai, jaise `ml-error-that-grows-with-class`).
- `ml-guess-unseen-film-stars`: `checker.py` aur `gen.py` learner tak na jaayein; asli judge par chalao. Teen M6c items ka `gen.py` NumPy maangta hai.
- M5b ke 10 items 512 MB se 1 GB maangte hain: judge par ek saath kai submit dekho.

**Migrations:** 0122 scene (juda), 0123 pages, 0124 Studio (0121 "Work with AI" ka hai, #211).
**Quality sessions** (28 Dec, 13:40 UTC; pictures asli player me, dheema loop, statement, bug ka jawab na khule), har ek ki branch `claude/ml-qa-<n>`:
QA 1 `session_01MiRzQ4nGgNFZo7kZEn1iGm` M0 M3 M4 · QA 2 `session_01MiRzQ78qzGPBnpXk4ZGHDo` M5b M6b M6c M7a M10 · QA 3 `session_01MiRzQ8HvDeXNra2PF4uQzf` M9 ·
QA 4 `session_01MiRzQ6GLfsMjjkZ25KjtF3` M11 · QA 5 `session_01MiRzQ5eSg3KNjp31dD9vFW` M5a M6a M7b · QA 6 `session_01MiRzQ66ULKoiC5E6FH1gqK` M12 ·
QA 7 `session_01MiRzQ6MSzNT9sifa7twAPj` M8. M1, M2, M13a apni branch par khud. M14c `session_01MiRzQ6AoHMjtCZpBYmta1a` (paper se code, 22; M14a se nikla).
**Quality jaanch poori aur judi (28 Dec, 14:25 UTC):** M0 se M13 (1,027 sawaal). M8 QA 7 ka hai
(ek slug M7 se takrata tha). M12 me QA 6 ka version chalta hai. Naya tool `scripts/ml-qa/controls.mjs`: phone par kate slider ke naam; baaki stages par chalana hai.
Web ke folder: W0 HTML, W1 CSS, W2 DOM, W3 components, W4 TypeScript, W5 React (Lane S), W10 "How the internet works" (`session_01MiRzQ7sHtZ2vP8cmgeQjxN`, `claude/web-net`). Folder ke number wahi rahenge (28 Dec, Faisle): page ka kram `language-tracks.json` se hai, internet pehle.
Import se pehle slug pakka: "bug dhoondo" ka slug bug ka naam na le (badalna baad me nahi hota).
Jodne se pehle: `node scripts/content-maths.mjs content/launch/M*` me 0, tolerance lane ki asli se milao, poora gate.

## Staging par live karna: poore kadam

**Kahan tak hua (28 Dec 2026):** kadam 1–5 poore (ML 1,163 live, 0 fail); kadam 6 me judge aur `web-judge-servers-on` hare, `web-page-on` ho gaya,
W10 (40) live; baaki imports ek ke baad ek chal rahe hain: `W0 W1 W2`, `W3 W4 W5`, `W6 W7`, `W8 W11 W12`. **W9 nahi.** Kadam coordinator ya owner ke liye hain.
*Staging admin* `ssh: … Connection timed out` par laal ho to GitHub ki wo machine VPS tak nahi pahunchi aur kuch nahi chala: wahi command dobara chalao. Kram zaroori hai. Import ke niyam: [STAGING.md](../STAGING.md) 2a.

1. **Merge.** PR #210 ka CI hara, phir `main` me merge. Import sirf `main` se chalta hai.
2. **Deploy apne aap.** Merge par *Deploy API (VM)* (migrations 0122, 0123, 0124, phir API) aur *Deploy pages (Vercel)* chalte hain. **Dono
   hare hone tak ruko**; deploy chal raha ho to import khud mana karta hai. Is waqt learner ko kuch naya nahi dikhta siwa "DSA Problems" naam ke.
3. **Import tabhi jab lane V ka code (tags se trick hatana, PR ka doosra hissa) staging par ho.** **Chhoti jaanch, bina publish.** Actions → *Content import (VM)* → Run workflow, branch `main`:

   | Input | Value |
   |---|---|
   | `stages` | `M0` |
   | `publish` | **off** |
   | `gates` | `produce` |
   | `concurrency` | `settings` |
   | `reproject` | `import` |
   | `visuals` | `none` (scene item ke andar hi hai; ye input sirf DSA ke dry run ke liye hai) |
   | `visuals_limit` | khaali |
   | `target`, `org`, `site` | `staging`, `parikshaa`, `demo` |

   Log me har item `PASS` hona chahiye. `FAIL` ho to wajah theek karo, `main` me lao, phir dobara.
4. **Asli import.** Wahi inputs, `publish` **on**, `stages` `M0`. Phir baaki, kram me, **ek run me kareeb 300 problems tak** (job 350 minute par
   kat jaata hai, aur kati hui stage ka kuch publish nahi hota): jaise `M1 M2 M3`, phir `M4 M5 M6`.
   Ek run khatam hone par hi agla. Sirf wahi folder do jo `main` par hain. Dobara chalana surakshit hai: jo pehle se hai wo `SKIP`.
   **Dhyan:** Courses screen on hai, isliye `publish` on hote hi us stage ka course Courses me aur problems search me dikhne lagte hain, neeche ke
   switch se pehle bhi. Pehle khud dekhna ho to `publish` off rakho aur console → Content → Content me drafts dekho.
   **Kitna samay (100 ML items):** pehle `concurrency` `4` par kareeb 15 minute, ab kareeb 9; `settings` (ek-ek karke) par kareeb 30, ab kareeb 18.
   Saare 1,163: `4` par 3 ghante se kam, ab 2 ghante se kam. Ye andaza hai: 26 Dec ke NUMPY import (50 items, 6.5 minute, `4` par) se, har item ke program
   runs ke hisaab se badhaya; tezi gVisor me yahan naapi gayi (NumPy 1.7 guna, seedha Python 2.4 guna), VM par nahi. Isliye **raat me `concurrency` `4`**, jab
   koi learner submit nahi kar raha (`4` runner ke dono slot le leta hai). Tezi tabhi milti hai jab nayi API aur runner deploy ho chuke hon (kadam 2).
5. **ML ka switch.** Actions → *Staging admin* → `ml-page-on` (pehle dry run, phir bina tick); band: `ml-page-off`. Ya Console → Site settings → Learn settings → Screens: **ML Problems** → On, Save. Learner ko kareeb 30 second me dikhta hai.
   *Staging admin → open-for-review* `ml` aur `web` screens ko **nahi** chhoota.
6. **Web, alag se, ML ke baad** ([WEB-STUDIO.md](WEB-STUDIO.md)). Judge ke bina Submit nahi hota. Import chalte waqt judge on/off mat karo.
   1. Actions → *Staging admin* (branch `main`), `site` `demo`: `web-judge-status`; phir `web-judge-on` **dry_run ticked** (jagah hai ya nahi); phir **bina
      tick** (image banti hai, API kuch second ke liye restart hoti hai). Hara tabhi jab judge ne ek page sach me jaancha ho.
   2. *Content import (VM)*, kadam 3 ke inputs, pehle `publish` off, phir on: `stages` `W10 W0 W1 W2`, phir `W3 W4 W5` (page wale 470).
   3. **Server wale (W6, W7, W8, W11, W12: 350):** pehle *Staging admin* → `web-judge-servers-on`, dry run phir asli. Hara tabhi jab judge ne apna ek server aur
      ek database chala kar dekha ho. Phir import `W6 W7`, phir `W8 W11 W12`.
   4. **Next.js (W9: 80) abhi nahi:** iska judge alag machine par chalega (owner ka faisla, "Ruka hua kaam"). Uske bina import mat karo: har item `FAIL` hoga.
   5. Actions → *Staging admin* → `web-page-on` (dono switch ek saath; band: `web-page-off`). Ya Learn settings → Features → **Web problems (Code Studio)** On, aur Screens → **Web Problems** On, dono ek Save me. Feature band ho to web problem kahin
      nahi dikhta (list, search, seedha link: 404). Jis stage ka import nahi hua, uske aage "Coming" dikhta hai.
   6. **Bojh:** staging par ek waqt me ek hi web submission judge hota hai. Aam server sawaal 4 s; ek saath 6 me aakhri 32 s; 45 s se zyada intezaar par "judge busy".
7. **Dekhna** (light, dark, phone): side bar me teen page; ML Problems me har import hui stage par ginti, baaki par "Coming"; ek chapter ka filter;
   ek problem khol kar picture chale, Run aur Submit chale; DSA Problems me koi `ml-` problem na ho; problem of the day DSA ka hi ho.

### Wapas lena

| Kya | Kaise | Asar |
|---|---|---|
| Page chhupana | Site settings → Learn settings → Screens → ML Problems (ya Web Problems) → Off, Save | link aur page turant gayab; data waisa hi. Problem ka seedha link, Courses aur search phir bhi khulte hain |
| Web poora band | Learn settings → Features → Web problems (Code Studio) → Off; judge: *Staging admin* → `web-judge-off`, dry_run bina tick | har web problem turant gayab, seedhe link se bhi |
| Course chhupana | Console → Content → Catalog → us course par Unpublish | Courses se gaya |
| Ek problem hatana | Console → Content → Problems → us problem par "Shown to learners" hatao, Save | list, search aur seedhe link se gaya; learner ke submissions rehte hain |
| Pura stage | upar ke dono, har problem par: **ek saath hatane ka koi button ya command nahi hai** | isliye kadam 3 aur chhote run |
| Code | revert PR → apne aap deploy | migrations wapas nahi jaate (sirf jodte hain, purani API ke saath chalte hain); [STAGING.md](../STAGING.md) ka "Rollback ka niyam" padho |

## Seekhne wale tak kya nahi jaata (lane V, 28 Dec)

- **Raaz:** `packages/api/src/learner-secrets.test.ts` OpenAPI se har learner GET route padhta hai aur unhe asli ML aur web problems par chalata hai
  (bina login, hal se pehle, hal ke baad), phir Run aur Submit: checker, gen, validator, brute, wrong solutions, hidden tests kahin nahi. Judge me
  `packages/runner/src/execute.test.ts` ("what a question keeps from the program it judges"): program ko checker ya expected output kisi file ya process me nahi milta.
- **Patterns:** `ml-` aur `web-` problem ke `tags` me publish hi nahi hote (`problemTags`, content-publish.ts); staff ke liye item aur `extras` me hain. DSA pehle jaisa.
  Ye publish ke waqt hota hai: pehle API deploy, phir `M*`/`W*` ka import. Jo item usse pehle live hua ho, us par naya version chahiye.
- **5 purane problems** (tolerance 0.000002, version +1; poora gate paas): merge aur deploy ke baad *Content import (VM)*, `stages: S9 S12 CLASSICS`, `gates: produce`,
  `publish: on`. Baaki items ka version aur hash wahi hai, isliye skip honge. S9: `kth-best-training-stretch-average` v3, `kth-fastest-stretch-of-a-long-run` v3;
  S12: `jeeps-within-walkie-talkie-range` v2; CLASSICS: `classic-travel-card-average-times` v2, `classic-extra-toppers-best-average-pass` v2.

## React, TypeScript aur internet ki sessions (28 Dec, 14:48 UTC se)

Base `claude/web-lane-studio` (cards W4, W5 usi par). TS A `session_01MiRzQ6eoHLCmEthzfDnR8Q` · TS B `session_01MiRzQ8Wnd69Ph1RghytFR7` · TS C `session_01MiRzQ4pQfXKVYsjb1mVzAe` ·
React A `session_01MiRzQ6keGCf5Mw7vGjoYLa` · B `session_01MiRzQ8PUamHsXgBNEkNVco` · C `session_01MiRzQ5nFy5NZE5hm1kyJk6` · D `session_01MiRzQ5e7a39344FTyqVoKo` ·
E `session_01MiRzQ91VYBe55RcTHut1EQ` · F `session_01MiRzQ6P9CKmFdFufEWoULi` · G `session_01MiRzQ7QYZXxxtMxxE5Gzq1` · H `session_01MiRzQ7rSHwoHJdKkFFz2ke`.
Branch `claude/web-ts-a`…`c`, `claude/web-react-a`…`h`. Internet: `claude/web-net` (W10).

## Server lanes: sessions (28 Dec, 16:01 aur 16:03 UTC se)

**Poora (28 Dec, 18:40 UTC): 430 / 430, saari 20 lanes judi.** Neeche ki list sirf itihaas ke liye. Platform: judge aur Submit 3A `claude/web-node-judge`, database 3B
`claude/web-mongo-server`, Next.js 3D `claude/web-next-judge`, Studio Lane S `claude/web-lane-studio`, runner Lane P `claude/ml-lane-pages`; sab isi PR me jude.

430 server wale sawaal (W6–W9, W11, W12). Base `claude/web-server-cards` (`ea3e3361b` ya uske baad; `claude/web-next-judge` usme juda hai). Har lane ke chapters aur story world: [SESSION-BRIEF-SERVER.md](../content/SESSION-BRIEF-SERVER.md), "Lanes".
Session band ho jaye to: us lane ki branch lo, dekho kaunse chapter pushed hain (`git ls-tree -r --name-only origin/claude/web-s-NN content/launch | grep item.json`), card se milao, baaki likho.

| Lane | Folder | Branch | Session |
|---|---|---|---|
| 01 | W6 | `claude/web-s-01` | `session_01MiRzQ7UjKaZtingThD1nkR` |
| 02 | W6 | `claude/web-s-02` | `session_01MiRzQ5pNDnvb6W4XXDpTr7` |
| 03 | W6, W7 | `claude/web-s-03` | `session_01MiRzQ8JqHygTd5eRmport8` |
| 04 | W7 | `claude/web-s-04` | `session_01MiRzQ5XhrafX4wMcm5cbDb` |
| 05 | W7 | `claude/web-s-05` | `session_01MiRzQ6Y7SpMA8L5BtJySxS` |
| 06 | W7 | `claude/web-s-06` | `session_01MiRzQ7SZquJSQ4Kcq3QJgd` |
| 07 | W7 | `claude/web-s-07` | `session_01MiRzQ8wskBWNrsx4hQKuLq` |
| 08 | W8 | `claude/web-s-08` | `session_01MiRzQ5UshvaKCxC6rT9Ume` |
| 09 | W8 | `claude/web-s-09` | `session_01MiRzQ9LbyjXNaiUtKsjPpu` |
| 10 | W8 | `claude/web-s-10` | `session_01MiRzQ5dRuJu8GkKVJvYS71` |
| 11 | W8 | `claude/web-s-11` | `session_01MiRzQ6jQqrVt1dDGSfffmF` |
| 12 | W9 | `claude/web-s-12` | `session_01MiRzQ8Dz5w1sQQ5tjP4JmK` |
| 13 | W9 | `claude/web-s-13` | `session_01MiRzQ87UQvWkc3rnE6g8TB` |
| 14 | W9 | `claude/web-s-14` | `session_01MiRzQ7Hinzm2TU4R7w1jm6` |
| 15 | W9 | `claude/web-s-15` | `session_01MiRzQ8KSkZMZ36Jazyd8Nm` |
| 16 | W11 | `claude/web-s-16` | `session_01MiRzQ4ma1Z7pGtGN2VDCfo` |
| 17 | W11 | `claude/web-s-17` | `session_01MiRzQ5fwxEoPnr657Hqp78` |
| 18 | W11 | `claude/web-s-18` | `session_01MiRzQ7UqH4DQwoJszLVVUR` |
| 19 | W12 | `claude/web-s-19` | `session_01MiRzQ8m6bZbZbU2nMouW3E` |
| 20 | W12 | `claude/web-s-20` | `session_01MiRzQ6gJKCTuzCStKGkurc` |

| Platform | Kaam | Branch | Session |
|---|---|---|---|
| 3A | Node aur Express ka judge, `check-cli` | `claude/web-node-judge` | `session_01MiRzQ6Jry5MXJcJwHCeFi5` |
| 3B | Hamara MongoDB (`f60511432`); 3A use `check-cli` me jod raha hai | `claude/web-mongo-server` | `session_01MiRzQ67b4EUSAPibs6RX5p` |
| 3D | Next.js ka format aur runner | `claude/web-next-judge` | `session_01MiRzQ9EeZ3JsP8oHsCHm7e` |
| Lane S | Code Studio | `claude/web-lane-studio` | `session_01MiRzQ4p8Z6jcDEUz95EJUi` |

**Ruka hua:** "Dockerfile and CI" (lane 18) ko `Dockerfile` aur `.yml` naam ki files chahiye; W12 (19, 20) ko chalte server par browser ka page; W9 ka import badi machine ke baad.

**Iske baad, kram me (coordinator ka note, 28 Dec 16:01 UTC):**

1. PR #210 (head `6b041a06d`) CI hara hone par merge; coordinator ke mutabik owner ne 28 Dec 14:31 UTC ko haan kaha. Phir staging deploy, M1, M2 aur baaki ka import, ML ka switch.
2. Ek PR: Studio part two aur W0–W5 (430 sawaal, likhe ja chuke), in branches se jod kar: `claude/web-a`…`k`, `web-ts-a`…`c`, `web-react-a`…`h`, `web-lane-studio`, `web-net`.
3. Server lanes jodna: slug aur title ke takraav dekho, manifests base ke rakho, poora gate.

## Coordinator ka agla kaam

1. Lanes ke message aate hi branch jodna (`claude/ml-*` me sirf `content/launch/M*`); ruki hui 4 sessions ko jagah khulte hi message.
2. Sab jude: `content-launch-dupes`, har stage ki ginti card se, kuch sawaal haath se dekhna, `--no-run` gate, `npm run check`, clients, budget, e2e.
3. PR → CI hara → staging deploy → "Content import (VM)" `M0`…`M14` → live dekhna. Production alag faisla hai.
4. Web ke baaki problems (kul 900) alag lanes me: Internet 40, HTML 60, CSS 90, DOM aur components 80, TypeScript 60, React 140, Node 60, Express 100, MongoDB 80,
   Next.js 80, login/testing/deploy 70, full-stack bug dhoondo 40; upar se 12 project.

**Owner ki manzoori (28 Dec 2026, 14:31 UTC):** "GitHub hara hote hi merge karke staging par live karo". Yani PR #210 hari hote hi merge, staging deploy, import aur staging par switch.
Production alag faisla hai.
