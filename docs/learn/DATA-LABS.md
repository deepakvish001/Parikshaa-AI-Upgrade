# Data Labs: browser me notebook, kadam-kadam project (plan, 29 Dec 2026)

**Status: DL0 (mock) ban gaya**, 29 Dec 2026 ([mock-v7](mock-v7/README.md), page `#labs`). **DL1 (notebook) product me ban gaya**, 29 Dec: owner ne kaha "Notebook shuru karo". Screen "Labs" har site par band hai, jab tak staff Learn settings me on na kare. **DL2 (activities, judge par jaanch, account me save) bhi ban gaya**, 29 Dec: owner ne kaha "DL2 shuru karo" ([#234](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/234)); `main` me hai, aur pehla lab 30 Dec ko staging par import hua. **DL3 (pilot)**, 30 Dec: owner ne kaha "DL3 shuru karo". Do lab aur aur "kahan atke" ka page ban gaye; teeno lab 30 Dec se staging par live hain; baaki: 5 asli learner. **DL4 (catalogue aur 27 naye lab)**, owner ne kaha "DL4 shuru karo" ([#252](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/252)): 31 Dec se kul 30 lab staging par live. Tracker row 198.

Owner ne DataWars ke 4 screenshot diye (dashboard, project, notebook, track ka popup) aur poochha: kya aise lab hamare
platform par ban sakte hain, aur kya iska plan maujooda plan me jud sakta hai. **Dono ka jawab haan.** Labs ka bada plan
pehle se hai ([LEARN-BUILD-LABS.md](../LEARN-BUILD-LABS.md) row 122, [CODE-STUDIO.md](CODE-STUDIO.md) §5 row 127). Ye file
uska pehla banne layak tukda hai: LV-K3 (notebook) aur LV-K5 (guided lab engine) ka data wala hissa.

## 1. Unke screen, aur hamare paas kya hai

| DataWars me | Hamare paas aaj | Naya kya |
|---|---|---|
| Track ka grid: vishay × level (Novice se Expert) | Sawaal bane hue: Python, SQL 220, NumPy 50, pandas 70, ML 1,163; har ek ka level | Grid wala page (vishay × L0–L4) |
| Track ka popup: skills aur "0/5 projects done" | Chapters aur unki ginti | Skill ke saath uske projects bhi |
| Project: baayen 12 activity, daayen notebook | Studio ka do hisse wala page (web problems) | Activity list wala panel |
| Jupyter notebook, apne dataset ke saath | Kuch nahi | **Browser ka notebook** (§2) |
| "Check Activity": variable jaancho | Judge, jisme NumPy aur pandas pehle se hain | **Variable ki jaanch** (§3) |
| Number likho, ya MCQ | MCQ ka jawab server par jaancha jaata hai | Number wala jawab |
| "Continue where you left", streak, badges | Bana hua | Lab ka kaam inme gine |
| Datasets aur Playgrounds page | Tables ka page (`/labs/tables`) aur free notebook | DL4 me bana |

## 2. Notebook kahan chalega

**Learner ke apne browser me** (Pyodide, licence MPL-2.0). Isliye har learner ke liye server par machine nahi chahiye.
DataWars jaisa poora Jupyter server har learner ko dena baad ki baat hai (E2, row 122).

29 Dec ko Studio jaise band frame (`sandbox="allow-scripts"`) me chala kar dekha: Pyodide 314.0.8, container ka Chromium,
files usi machine se:

| Jaanch | Nateeja |
|---|---|
| Python shuru hona | 1.8 s |
| Ek cell ka variable agle cell me | milta hai |
| Hamari cookies padhna | nahi padh saka |
| Notebook ke code se hamari site ko request | ruki |
| `while True` ko Stop | ruka; Python 1.3 s me dobara taiyaar (variables chale jaate hain, cells phir chalane padte hain) |
| Download, sirf Python | lagbhag 6.3 MB (gzip), phir browser ke cache se |

**DL1 ki naap (29 Dec, container ka Chromium, files usi machine se, 4 CPU):**

| Kya | Kitna |
|---|---|
| Pehla download: Python + NumPy + pandas | 21.4 MB files, raste me kareeb 14 MB agar server compress kare; phir browser ke cache se |
| Chart ke liye matplotlib | 9.6 MB aur, sirf jab pehla chart bane |
| Python + pandas taiyaar | kareeb 4.5 s |
| Pehla chart | kareeb 2 s |
| Python ki memory | 79 MB, matplotlib ke saath 113 MB |

**Abhi nahi naapa:** asli saste phone aur dheema net. Ek phone par haath se dekhna baaki hai.

Banate waqt ke niyam:
- **Classic worker**, module worker nahi: module wala is band frame me shuru hi nahi hua.
- Files hamari apni site se, bahar ke CDN se nahi. Build unhe Pyodide ki official jagah se laakar SHA-256 se jaanchta hai
  (`scripts/fetch-python-kit.mjs`, list `python-kit.json`); galat file ya CI me na mile to build ruk jaata hai.
- **Frame ka network poora band** (`connect-src 'none'`). Files hamara page laata hai aur frame ko de deta hai. Test me learner ke
  code ne XHR, fetch, script, socket aur worker se ek asli server tak jaane ki koshish ki: ek bhi request nahi pahunchi.
- WebAssembly ki ijaazat (`wasm-unsafe-eval`) **sirf notebook ke frame ko**. Learn aur contest ke page jaise hain waise.
- Cell ka output **saade data** ki tarah aata hai (table ke khaane, text, PNG) aur page use khud banata hai. Learner ka HTML kabhi
  HTML ban kar nahi dikhta. (Plan me output frame ke andar tha; ye usse surakshit, aur theme, phone aur screen reader par behtar.)
- `input()` nahi chalta, aur bahar ki library install nahi hoti: sirf numpy, pandas, matplotlib. Dono par saaf sandesh.
- Phone: padhna, number aur MCQ. Notebook ke liye "laptop par jaari rakho".

## 3. Jaanch kaise ho ki jawab asli ho

Browser me chala code learner badal sakta hai, isliye wahan ka nateeja sirf turant madad hai.

1. **Run:** browser me, turant.
2. **Check:** us activity tak ke cells judge par chalte hain. Hamara driver maange hue variable ko likh kar deta hai
   (columns, dtype, rows), aur milaan **judge ke bahar** hota hai. Sahi jawab learner ke code ke paas kabhi nahi jaata.
3. **Doosra chhupa data:** wahi columns, alag rows. Haath se likha jawab yahan pakda jaata hai.
4. **Number aur MCQ:** server par milaan. Kitni koshish lagi ye likha jaata hai, taaki tukka saboot na bane.
5. Galat par saaf wajah: "50 rows chahiye the, 51 aaye" ya "column `age` nahi mila".

Dhyan: judge par pandas 3.1.2 (Python 3.11) hai, browser me 3.0.2 (Python 3.14). Isliye har lab ka sahi hal **dono jagah** pass
hona chahiye, tabhi import ho.

Judge ki aaj ki seema me pehle labs aa jaate hain: ek input 1 MB, yaani 10 se 15 hazaar chhoti rows. Bada dataset ho to
runner ko file padhne dena hoga (ye ML-AI-PLAN §7 me bhi chahiye). matplotlib aur scikit-learn judge par nahi hain:
pilot me chart browser me banega aur uska sawaal MCQ hoga.

**Jaisa bana (DL2, 29 Dec):**

- Format [../content/LAB.md](../content/LAB.md), pehla lab [content/labs/mandi-prices](../../content/labs/mandi-prices). Judge ka driver `core/src/lab-driver.ts`, milaan `core/src/lab-check.ts`, API `learn-labs.ts`, page `web/src/learn/labs/`.
- **Pehle ka cell fail ho to bhi jaanch aage chalti hai.** Learner ka koi kachcha cell uski sahi activity ko fail nahi karta. Chart ke cell judge par kuch nahi karte.
- **Doosri table par sirf itna bataya jaata hai** ki code wahan nahi tika. Uski koi value ya error kabhi nahi dikhti.
- **Hamara jawab** teen hint ke baad khulta hai, aur wo activity "with help" likhi jaati hai. Khaali cell ya judge busy ho to koshish nahi ginte.
- Lab ki koi ghadi nahi. Naya version aaye to sahi ho chuki activity sahi rehti hai.
- **Naapa (container, 4 CPU, gVisor ke bina):** ek Check, dono table, 0.7 se 0.9 s. **Staging ke judge par (gVisor, 30 Dec, import ke log se):** ek Check, dono table, kareeb 1.8 s (35 Check 64 s me).
- Publish se pehle ke gate: hamara jawab dono table par bane aur pass ho, khaali notebook fail ho, har galat hal wahin pakda jaaye jahan likha hai. CI ye judge ki asli image par chalata hai. Browser wale pandas par hamare jawab e2e test chalata hai.

## 4. Ek lab kaisa hoga (hamara namoona)

**"Mandi ke bhaav" (pandas, L1, 10 activity).** 12,000 rows: tareekh, mandi, rajya, fasal, bhaav, aavak.

1. Notebook data dikhata hai: `head`, `info`, ek chart. Learner bas chalata aur padhta hai.
2. Pehli paanch: sirf pyaaz ki rows (`onion`), do rajya, columns ka kram. Jaanch: variable.
3. Do: "kis mahine bhaav sabse upar gaya?" Jaanch: number aur MCQ.
4. Do: khaali bhaav bharo, mandi ke hisaab se average. Jaanch: variable, chhupe data par bhi.
5. Aakhri: chart dekh kar ek nateeja chuno, aur "ye tareeka kyun?" ka ek chhota sawaal.

Har lab me: English aur Hinglish, 3 hint, sahi hal, aur 3–4 aam galat hal jo fail hone chahiye.

**DataWars se kuch nahi lenge:** na text, na project, na chitra, na dataset. Unka FIFA data bhi nahi, uska licence saaf nahi. Data hamara
banaya hua, ya khule licence ka; har dataset ke saath uska licence likha ho.

## 4a. Catalogue (DL4)

Track = ek vishay, ek level, do ya teen lab. Tracks ki list `packages/core/src/lab.ts` ke `LAB_TRACKS` me hai; har lab apna `track` aur
`skill` batata hai (`docs/content/LAB.md`). Jis track me koi lab live nahi, wo page par nahi dikhta, isliye page kabhi khaali vaada nahi karta.

| Vishay | Level: track | Lab |
|---|---|---|
| pandas | Start: First look at a table | Library loans |
| | Basic: Questions to a table | Mandi prices, Chai stalls, Hostel complaints |
| | Medium: Clean a messy table | Tiffin orders, Power meters |
| | Medium: Dates and time | Metro rides, City air |
| | Hard: Join many tables | Results from three tables, Rain gauges |
| SQL | Basic: Ask a table questions | Phone recharges, Blood camps |
| | Medium: SQL and pandas together | City cycles, Movie tickets |
| | Hard: Windows and ranks | Street cricket, Kirana ledger |
| | Expert: Hard questions of a business | Gym visits, From install to first order |
| NumPy | Basic: Arrays instead of loops | Attendance grid, Auto fares |
| | Medium: Work on whole grids | A small photo, Riders and orders |
| | Hard: Simulate and solve | The ticket counter, Solar roof |
| Statistics | Basic: Mean, spread, surprise | How long a parcel takes, One-kilo packs |
| | Medium: From a few to all | Sleep and marks, Ask a few homes |
| | Hard: Did the change work? | Two sign-up pages, Two coaching centres |

- **Labs** (`/labs`): sabse upar agla lab (jo adhura hai, warna sabse aasan jo nahi hua), phir vishay × level ka grid, phir free notebook. Track dabane par
  popup: har lab kya sikhata hai, kitna hua, aur seedha link.
- **Tables** (`/labs/tables`): har lab ki table, uske columns, kahan se aayi, download, aur us par bana lab. Chhupi hui doosri table kahin nahi dikhti.
- Learner ki doosri (free) table upload karna is tukde me nahi hai.
- **Lab kaise bane:** har lab ki table hamare program se (`docs/content/tools/lab_*.py`), kahani aur galat jawab hamare. Likhne wale ke alawa kisi aur ne har naya
  lab bina jawab dekhe do tareeke se hal kiya. Isse pata chala: ek sahi jawab galat maana ja raha tha (khaali complaints ki ginti), kai sawaal round karne par
  chup the, aur ek hint galat number par le jaata tha. Teeno theek hue, aur niyam `docs/content/LAB.md` me hain.

## 4b. Streak aur "Continue" (tracker row 210)

- **Din kab ginta hai:** ek din (India) me 3 activity pehli baar sahi, hamara jawab khole bina; ya us din ek lab poora, jisme us din ki kam se kam ek
  activity khud sahi ho. Hint lene se ginti nahi rukti. Wahi activity dobara sahi karna naya din nahi banata. Ginti staff badalte hain: Console → Badges →
  Streak rules → "Lab activities right in a day" (0: lab nahi ginte). Sirf aage ke dino par.
- **Kahan:** `learn-streak.ts` (`labRight`), migration 0165 (`learn_streak_days.way = 'lab'`). Check sahi hote hi din pakka; wo na ho paaye to har ghante wala
  sweep pakka karta hai. Streak panel aur Today ki hafte ki patti me bhi lab ka din dikhta hai.
- **"A lab you began":** Today par (dono roop) sabse taaza adhura lab, kitna hua aur "Continue". `GET /practice/:site/lab-at-hand`. 14 din se chhoda hua lab
  nahi dikhta. Labs page ka pehla lab bhi ab sabse taaza adhura wala hai.
- **Nahi:** leaderboard ke points, coins aur public profile ke khaane me lab nahi ginte. Wo alag faisla hai.

## 4c. Machine learning ke lab (DL5, tracker row 214)

**Naap (31 Dec, container ka 4 CPU):**

| Kya | Kitna |
|---|---|
| Judge par `sklearn` import, NumPy aur pandas ke upar | kareeb 0.7 s (pehli baar 2 s); memory 215 MB |
| 60 se 100 tree ka RandomForest, 6,000 rows | 4 s; HistGradientBoosting 0.2 s. Isliye lab me 1 se 6 hazaar rows, chhote forest |
| Judge ki image | kareeb 140 MB badi (SciPy 110, scikit-learn 31) |
| Browser me scikit-learn | 18.7 MB files (SciPy 14 MB), sirf jab koi cell use maange; aane aur import me kareeb 8 s |

- **scikit-learn 1.8.0 dono jagah ek hi version**, isliye `random_state` wala tree dono jagah wahi tree hai. Browser ka kit `python-kit.json` ka set `learn`; judge `Dockerfile.runner`.
- **matplotlib judge par nahi lagaya** (plan me tha). Tasveer se jawab jaancha nahi ja sakta; chart browser me banta hai aur uska sawaal MCQ hai. Image aur samay bache.
- **Score wali activity:** variable me model ke anumaan, har row ka ek. Sahi jawab judge ko kabhi nahi bheje jaate: anumaan bahar aakar milaaye jaate hain (`core/src/lab-score.ts`; MAE, RMSE, accuracy, F1, ROC AUC, average precision; numbers scikit-learn jaise hi). Learner ki table aur doosri table, dono par bar paar karna hota hai. Doosri table par model wahin dobara seekhta hai, isliye haath se likha number wahan girta hai.
- **Bar paar hone ke baad bhi behtar kar sakte hain.** Sabse achha score (doosri table wala) rakha jaata hai. "Show our model" dabane ke baad naye score nahi rakhe jaate, aur wo page par pehle se likha hota hai.
- **Score board bina naam ka:** 5 learner bar paar karein tab khulta hai: top 10 score, beech ka score, aur aapki jagah. Naam nahi dikhte, isliye alag ijaazat bhi nahi chahiye. Jawab ya table badle to board naya; sirf shabd badle to wahi. Migration 0167.
- **Bade table:** 850 KB se badi table judge ko pack hokar (gzip) jaati hai, driver khol leta hai. Ek taraf 3 MB tak: kareeb 40 hazaar rows.

| Track | Lab | Stage ka project |
|---|---|---|
| Basic: Train a first model | Flat rents (`flat-rents`) | |
| Medium: A score you can trust | A score too good (`too-good-score`): 5 leak dhoondein | M4 |
| | Rare alerts (`rare-alerts`): 30 hazaar payment, bahut kam fraud | |
| Medium: Find groups nobody named | Kinds of shoppers (`shopper-groups`): k-means | |
| Hard: Write the model yourself | House prices, your own model (`own-solver`): apna ridge solver | M5 |
| Expert: Trees that learn from mistakes | Build a mini booster (`mini-booster`), jo random forest ko haraye | M6 |

## 5. Kram

| Tukda | Kya | Done kab |
|---|---|---|
| **DL0 Mock** | 3 screen, hamare v7 roop me: track grid, project page, notebook | Owner haan kahe |
| **DL1 Notebook** ✅ | Frame, cells, table aur chart ka output, Stop, apne aap save (abhi isi device par; account me DL2 ke saath) | Chrome, Firefox, Safari me; laptop aur saste phone par size, samay aur memory naape; contest ke page ke headers na badlein |
| **DL2 Lab engine** ✅ | Lab ka format, activity list, variable / number / MCQ ki jaanch, hint, progress | Khaali starter fail, sahi hal pass, har galat hal pakda jaaye; data export aur delete me lab bhi |
| **DL3 Pilot** 🟡 | 3 lab, 31 activity: pandas filter ("Mandi prices"), pandas saaf karna ("Tiffin orders"), SQL + pandas ("City cycles"). Console → Content → Labs → "Where learners stop" | Staging par live; 5 learner poora karein; kahan atke ye dikhe |
| **DL4 Catalogue** ✅ | Grid, track popup, tables page (§4a); 30 lab, 317 activity: pandas 10, SQL 8, NumPy 6, statistics 6 | Tests ke saath; 31 Dec se staging par 30 lab live ([import](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/actions/runs/52880773618)) |
| **DL5 ML labs** ✅ | scikit-learn judge par aur browser me, bade table, score wali activity, bina naam ka score board (§4c); 6 lab, 64 activity (kul 36 lab, 381) | ML ke M4–M6 ke stage project lab ban jaayein; 31 Dec se staging par live |

DL2 ka engine sirf data ke liye nahi: Build Labs ke E1 projects (apna shell, HTTP server) aur web ke guided labs isi par chalenge.
Linux, Docker aur cloud labs ko asli machine chahiye, unka kharch alag hai; wo LEARN-BUILD-LABS P1 me hi rahenge.

## 6. Kharch aur khatre

- **Kharch:** notebook ka server kharch lagbhag shunya. Kharch sirf Check par, jo aaj ke judge par jaata hai.
- **Judge par bheed:** ek lab me 10–12 Check hote hain, ek sawaal se kahin zyada. Naap (30 Dec): ek Check kareeb 1.8 s, staging par do slot (2 CPU), yaani ek minute me kareeb 65 Check, jo saare Submit ke saath bante hain. Ek lab me 6 se 8 variable hain, 45 minute me, isliye 5 learner ke pilot ka bojh na ke barabar hai. Line me koi 45 s se zyada nahi rukta: hisaab se ek hi pal me kareeb 50 log Check dabayein to sabka ho jaata hai, usse aage walon ko "judge busy" dikhta hai (koshish nahi ginti). Poori class ke liye ya bade launch se pehle judge ke slot badhane honge. Ye hisaab hai; ek saath bahut log chala kar nahi dekha.
- **Purana laptop, dheema net:** pehli baar ka download bada hai. Loading dikhe, aur activity tab tak padhi ja sake.
- **Content asli kaam hai:** engine ek baar banega, har lab me dataset, activities aur galat hal alag se banane honge.

## 7. Owner ke faisle

1. **Shuru karein?** Owner, 29 Dec: "Mock shuru karo". Mock dekh kar haan ho to DL1.
2. **Pehla vishay?** Salah: pandas; 70 sawaal pehle se hain, lab unhi ke upar baithega.
3. **Page kahan?** Salah: side bar me "Labs"; baad me web aur Build Labs bhi isi me.
4. **Free ya Plus?** Salah: har track ke pehle 2 lab free, baaki Plus. Pilot sabke liye free.
