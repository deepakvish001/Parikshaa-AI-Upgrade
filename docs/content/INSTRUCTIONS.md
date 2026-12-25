# Content kaise banayein: owner ki team ke liye (17 Nov 2026; format v1.1, 1 Dec 2026)

Learn launch ka content (DSA 1,000, SQL 300, aptitude 1,000, CN/OS/DBMS/LLD/OOD, C/C++/Python/Java/JS, system
design + projects, aur DSA + CP curriculum) team **doosre AI** se banayegi. Ye file batati hai kaise: kadam,
originality ke niyam, har type ki quality checklist, aur review ka niyam. Format: [CONTENT-FORMAT.md](CONTENT-FORMAT.md)
(v1.1: do bhasha, pictures, curriculum ke fields). Prompts: [prompts/](prompts/). Gold samples:
[content/samples/](../../content/samples/). DSA + CP curriculum ki lanes ka brief:
[curriculum/FACTORY.md](curriculum/FACTORY.md). Tracker: plan row 141, 142.

## 1. Kadam (har batch)

1. **Batch chuno:** ek type, ek topic, 20–50 items (jaise "DSA arrays L1, 30 problems"). Har item ka slug, tier,
   difficulty/level, track aur module pehle se ek sheet me likho (duplicate slug na bane). Tier abhi `public` rakho:
   premium problems aur premium lessons publish par ruk jaate hain jab tak problem lock (P40) na aaye (§6).
2. **Prompt jodo:** `prompts/_shared-rules.md` + type ka prompt + `schema/common.schema.json` + type ka schema + 1–2
   samples (isi type ke, `content/samples/<type>/`) + request block (sheet se bhara hua). DSA me ek baar me **ek**
   problem maango (lamba editorial); MCQ me 10–20 ek saath.
3. **Output bilkul schema ka JSON ho, do bhasha me:** pehle poora item **simple English** me (`text_language: "en"`),
   phir `translations["hi-Latn"]` me wahi text **Hinglish** me (Roman script, Devanagari nahi), CONTENT-FORMAT §2h ke
   niyam se: wahi keys, code aur markers bilkul wahi, numbers digits me ("3 log", "teen log" nahi). Lambi cheezein
   (editorial, solutions) alag files me rakh sakte ho aur JSON me `{"$file": "editorial.md"}` likho (CONTENT-FORMAT
   §2e); Hinglish wali file `editorial.hg.md`. Samples me `$file` isi tarah hai (unka Hinglish slice P07 me aayega;
   do bhasha ka namoona abhi `content/launch/S*/` ke items hain).
4. **Folder banao:** `<batch>/manifest.json` (bundle_id, version, author, licence, originality, tracks, aur v1.1 me
   `"languages": ["en", "hi-Latn"]`, `"text_language": "en"`, har track ka `translations["hi-Latn"]`: title,
   description, modules usi kram aur ginti me) aur har item apne folder me (`<batch>/<slug>/item.json` + files).
   Module ka naam `placement.module` me English (base) title se. Har item ki module me apni `position` (do item ek
   position par = FAIL).
5. **Validator chalao** (repo ki jad me, `npm run build` ek baar ke baad):
   ```
   node scripts/content-validate.mjs <batch-folder>             # sab gates, runner par (Docker sandbox me)
   node scripts/content-validate.mjs <batch-folder> --no-run    # sirf schema + niyam (jaldi; kuch nahi chalta)
   node scripts/content-validate.mjs <batch-folder> --mutate    # DSA: tests kitne galat code pakadte hain
   node scripts/content-validate.mjs <batch-folder> --pack batch.json   # upload ke liye ek JSON
   ```
   Har item `PASS` ya `FAIL` ke saath kaaran. Gate 1 (schema) aur gate 2 (niyam, dono bhasha ki jaanch samet) wahi
   code hai jo upload chalata hai (`packages/api/dist/`), isliye niyam badle to `npm run build` dobara. Validator
   v1.1 ko seedha padhta hai: `translations`, `manifest.languages`, `lesson.course: "dsa"` hatakar copy banane ki
   zaroorat **nahi**; asli folder par chalao. Bundle ka code (AI ka likha) **sirf sandbox me** chalta hai: default me
   runner image (`Dockerfile.runner`) Docker me, bina network ke (pehli baar image banti hai); ya `--runner-url URL`
   (pehle se chalta runner, token `RUNNER_TOKEN` me). `--unsafe-local` code isi machine par bina sandbox chalata hai
   (gcc, g++, javac, Node, python3 chahiye): **sirf ek disposable container me, apne hi bundle par**. Teeno me se
   kuch na ho to validator code nahi chalata aur yahi flags batata hai.
6. **Jo laal ho, theek karo** (§3 ki table). AI ko error wapas do: "Validator ne ye kaha: ... Sirf ye theek karke
   poora JSON dobara do." Jab tak sab `PASS` na ho, upload mat karo.
7. **Khud padho** (§5 ka review niyam), `authoring.review.state` ko `self-checked` karo.
8. **Upload:** console → bulk upload → ZIP (folder) ya `--pack` wala JSON (file 20 MiB tak, ek bundle me 600 item
   tak). Gates 1–2 turant, baaki runner wale gates content lane me (learners ke peeche), report console me. Har item
   draft me jaata hai. Ek organisation ek ghante me 60 console upload tak kar sakti hai, aur 3,000 item tak runner ke
   intezaar me reh sakte hain; usse upar upload 429 "busy" ke saath lautta hai aur kuch nahi rakhta: thodi der baad
   dobara. (Repo ka content import, `Content import (VM)` workflow, in caps se bahar hai; wo coordinator chalata hai.)
9. **Publish:** sirf Owner ya **Content reviewer**, aur wo bhi **is session me two-step sign-in (TOTP)** ke saath;
   bina uske 403 `two_factor_required`. Content editor (insaan ya API key) sirf upload aur draft. Publish par kuch
   item gates paas hone ke baad bhi rukte hain (§6): jawab ki `refused[]` me code ke saath.
10. **Badlaav:** published item badlo to uska `version` +1 karo, manifest ka `version` bhi; dobara upload karo. Jo
    draft abhi publish nahi hua, use usi version par dobara upload kar sakte ho (draft badal jaata hai). Same version
    + same content: skip. Published version ko bina version badhaye badla to refuse ("raise the version"); chhota
    version bhi refuse (CONTENT-FORMAT §2a). Picture ki file badli to bhi content badla (hash me picture ki SHA-256).
    Slug kabhi mat badlo.

## 2. Originality ke niyam (zaroori)

- **Kabhi copy nahi:** LeetCode, GeeksforGeeks, InterviewBit, HackerRank, Codeforces, CodeChef, AtCoder, CSES,
  IndiaBix, koi kitaab ya course: na statement, na kahani, na examples, na tests, na editorial. Idea (two pointers,
  percentages) sabka hai; shabd, kahani, numbers aur tests **hamare** hon.
- **Kahani badlo:** apni Indian kahani (chai stall, metro, hostel, canteen), apne naam aur numbers.
- **Apne tests:** generator + reference se bante hain; kisi site ke tests kabhi nahi.
- **Company tag** sirf saboot ke saath (`verified: true`, source). Andaaze ka "Amazon me poocha" nahi.
- **Jaanch:** har batch me 5 items ka statement Google me (pehli 2 line, quotes me) daal kar dekho; milta-julta mile
  to item dobara likhwao. Validator bundle ke andar duplicate pakadta hai; console bank se bhi milaata hai.
- AI ke bane content me **koi niji kissa** nahi ("maine interview me...").
- **Pictures** apni banayi hui hon: kisi site, kitaab ya app ka screenshot nahi, asli company ka logo nahi.

## 3. Validator ke aam errors aur kya karein

| Error | Matlab | Kya karo |
|---|---|---|
| `missing "x"` / `unknown field` | Schema se bahar | AI se: "schema ke bilkul wahi fields" |
| `wrong solution ... passes every test` | Tests kamzor | Us galti ko pakadne wala test `anti`/`edge` me jodo |
| `reference (java) does not pass` | Bhashayein sahmat nahi | Usi bhasha ka reference theek karo (aksar overflow ya I/O) |
| `starter ... already passes` | Starter me jawab | Starter ka function default lautaye |
| `breaks the constraints (validator)` | Test niyam todta | Generator ke args ya validator theek karo |
| `editorial: N words, below 85%` | Chhota editorial (Hinglish wale par bhi lagta; long DSA editorial level ke target par: "the L2 long target 9500") | Gehrai badhao: aur examples, galat raaste, proof, variants; bharti nahi (EDITORIAL-STYLE §6) |
| `editorial_length: target_words N is under the L2 long target 9500` (warning) | Long editorial ka `target_words` level se kam | `target_words` level ka likho (§4 ki table) |
| `seo.title: ...` / `seo: reads as Hinglish` | Search fields galat (CONTENT-FORMAT §2j) | Sirf saada English, bina Markdown/link; title ≤ 60, description 120–155, 4–8 keywords |
| `## headings must be exactly ...` | Dhaancha galat | 5 headings isi kram me (Hinglish me apne naam: Samasya, ...) |
| `"### Brute force" missing in step 2` | L1 se upar dono chahiye | `### Brute force` aur `### Optimal` dono likho; L0 par inki jagah ek `### Direct approach` (Hinglish: `### Seedha tareeka`) chal jaata hai (EDITORIAL-STYLE §2a) |
| `solver says ..., the key is ...` | Jawab galat | Sawaal ya key theek karo; solver ko sach maano jab tak galat na nikle |
| `links to another problem site` | Bahar ka link | Hatao; `related` me apne slugs |
| `banned phrase` | AI ke ghise shabd | Line dobara likho |
| `rubric: weights sum to N` | Rubric | Kul 100 |
| `test x is 2.3 MiB; the runner takes at most 1 MiB until P37` | Runner ki seema (input ya expected output, har test 1 MiB tak, P37 tak) | Constraints chhote (n ≤ 10^5, values ≤ 10^6); lanes 900 KB tak rakhti hain |
| `translations.hi-Latn missing: this bundle's manifest asks for en and hi-Latn` | Hinglish hai hi nahi | Poora `translations["hi-Latn"]` likhwao |
| `translations.hi-Latn.x missing` / `the item has no x` | Translation me key kam ya zyada | Wahi keys jo item me hain (type ka prompt list deta hai) |
| `... entries, the item has N (the same count, in the same order)` | List ki ginti alag | Har entry ka translation, usi kram me |
| `the code blocks differ from the item's` | Translation me code badla (comment bhi) | Code block English wala hi copy karo |
| `the [[...]] markers or {{placeholders}} differ` | Marker chhoot gaya ya badla | `[[code-tabs]]`, `[[visual:id]]`, `[[img:key]]`, `{{name}}` wahi |
| `the numbers differ from the item's (write numbers as digits in both languages)` | Number shabdon me likha ya galat | Digits me, wahi number; statement, format, constraints, hints, stem, options, quiz me ye error hai |
| `Hinglish is written in Latin script, not Devanagari` | Devanagari aa gayi | Roman Hinglish me likho |
| `the item is written in en already` | Translation base bhasha me | Translation sirf doosri bhasha (`hi-Latn`) me |
| `not translated: 88% the same words as the item's text` | English hi copy (L8, error; formats aur constraints me bhi) | Sach me Hinglish me likhwao (`reading-cp-statements` bhi: wahan sirf task wali English line `>` quote me rehti hai). Sirf jahan curriculum jaan-boojh kar English maange, translation ke `keep_base` me us field ka naam likho (CONTENT-FORMAT §2h) |
| `` the `code` spans differ from the item's `` | Backticks ke andar ka text badla, ya ek taraf backticks zyada/kam (L5) | Har `` `code` `` span bilkul item wala, utni hi baar; backticks ke andar kabhi translate mat karo |
| `keep_base[0]: must be one of ...` / `keep_base: "x" may not be kept ...` / `the item has no text at x to keep` | `keep_base` me galat naam | Sirf woh text jo learner ko padhna hai: DSA ka `statement`, `input_format`, `output_format`, `constraints`, `statement_rules.no_answer`...; SQL/MCQ ka `stem`, MCQ ka `passage`. Title, hints, editorial, explanation, revision card kabhi nahi; lesson me kuch nahi. Aur sirf jo item me ho |
| `kept in English (keep_base), so it is the item's text exactly, or left out` | Kept field me English se alag text (upar ek line, ya badla hua copy) | Field translation se hata do, ya bilkul item wala text rakho: Learn wahan item ka text dikhata hai. "English jaan-boojh kar" wali baat hint ya editorial me likho |
| `it looks cut short` | Translation aadhe se chhota (L6) | Poora matlab likho; warning `check it says the same` 75%–160% ke bahar par |
| `link to x is not on the allowed list` | Link allowed host par nahi (L15) | Link hatao ya allowed host (cppreference, Oracle docs, Python docs, MDN, PostgreSQL docs, cp-algorithms) |
| `line N shows as plain text on Learn's page` | Line code block ya heading jaisi dikhti hai par khulti nahi (` ```cpp run `, ` ```a``` text `, beech me `#`) | Fence ke baad sirf bhasha ka naam (` ```cpp `); `#` heading line ke shuru me |
| `[[img:x]] names no picture in media` | Marker ka picture nahi | `media` me us key ki entry, ya marker hatao |
| `images: pictures in an upload are not taken yet` | MCQ `images` abhi upload nahi hote (P18 tak) | Sawaal bina picture ke likho, ya baad me console me jodo |
| `glossary: the term "x" twice` | Ek shabd do baar | Ek hi entry |
| `manifest: tracks dsa-cp: stages[i] ("…"): the module "x" is not one of this track's modules here` | Stage me galat module naam | Manifest ka title, translation ka title, ya curriculum ka `title_en`/slug |
| `checkpoints x: y is in set 1 and set 2` | Retake me wahi sawaal | Har set me alag sawaal |
| `... is not a problem or MCQ of this bundle or one uploaded to the site already` | Checkpoint ka slug kahin nahi | Sawaal isi bundle me rakho ya pehle upload karo (validator ise warning deta hai, upload refuse karta hai) |
| `placement: position N of module "M" ... give each item its own position` | Do item ek jagah | Positions alag (curriculum: chapter ka index × 100 + n) |
| 429 `busy` (upload par) | Ghante me 60 upload ya 3,000 intezaar wale item paar | Baad me dobara; bade bundle chhote karo |

## 4. Quality checklist (type ke hisaab se)

**Editorial ki lambai (owner ki checklist: yahi `editorial_length.target_words` me jaata hai).** Owner ka faisla 11
(3 Dec 2026, tracker 142w): **DSA editorial Claude likhta hai**, har naya ya dobara likha DSA editorial
`form: "long"`, lambai **level ke hisaab se**, public aur premium dono, dono bhasha:

| Type | `target_words` | Gate fail (85% se neeche) |
|---|---|---|
| DSA L0 | long 3,000 | 2,550 |
| DSA L1 | long 5,500 | 4,675 |
| DSA L2 | long 9,500 | 8,075 |
| DSA L3, L4 | long 11,000 | 9,350 |
| SQL | standard 600 (easy) · 900 (medium) · 1,200 (hard); premium +30% | 85% |
| Aptitude explanation | 120–300 shabd (premium 200–400) | — |
| Lesson (owner ke writers, [WRITER-GUIDE.md](WRITER-GUIDE.md)) | ~2,500 shabd (S0–S5: `dsa-cp.json` ka target ya 2,500, jo bada) | 800 se neeche fail, 1,200 se neeche warning |
| HLD/LLD reference solution | 1,200–2,500 (premium 2,000–3,500) | — |

Gate long DSA editorial ko uske apne `target_words` aur level ke target me jo bada ho, uske 85% se neeche fail karta
hai (`LONG_EDITORIAL_WORDS`, `content-rules.ts`); DSA aur SQL ka Hinglish editorial bhi usi target par jaancha jaata
hai, aur lesson ka 800 shabd wala niyam har bhasha par (L7). Shabd code blocks ke bahar gine jaate hain. 800 ki L0
chhoot sirf purane `standard` editorials par hai (S0–S5 ke 1,672 launch editorials `standard` hain: L0 1,000, L1
2,500, L2 3,500, L3 5,000; naya roop aane tak live). **Lamba matlab gehra, bhara hua nahi:** har example poora hal,
galat raaste aur unka galat output, sahi hone ka proof sketch, follow-up variants hal ke saath, aam galtiyan
(EDITORIAL-STYLE §6 ki ginti, level ke hisaab se). Har lamba editorial `node scripts/content-editorial-depth.mjs
<folder>` se bhi jaata hai: dohraaya paragraph error, baaki kami note (`--strict` par error; target ke 85% se upar
ki kami sirf warning, gate jaisi). DSA + CP curriculum ke
L0 ke liye [curriculum/FACTORY.md](curriculum/FACTORY.md) §3 aur EDITORIAL-STYLE §2a.

**DSA**
- [ ] Statement apna; har variable ki seema; "jawab nahi" aur khaali output ka niyam likha; ties ka niyam.
- [ ] 5 bhasha ke reference sab tests pass; brute random_small par sahmat; 2+ galat solution fail (TLE aur WA).
- [ ] Tests: samples, minimal, boundary (har variable ka min/max), edge (§4b ki list), random_small 10+,
      random_large 3+, anti; kul L0 15 · L1 20 · L2 30 · L3 40 · L4 50. Har test ka input aur output 1 MiB se kam
      (P37 tak).
- [ ] Overflow: jahan 2^31 paar ho, starter 64-bit aur ek test jo `int` ko todta hai.
- [ ] Starter 5 bhasha, fast I/O, compile hota hai, pass nahi. Java ki `In` class `// fold:start In` aur
      `// fold:end` ke beech.
- [ ] Editorial: 5 headings, 3+ Note, 3+ "Why this example?", brute → better → optimal, galat raaste unke galat
      output ke saath, proof sketch (L1 se), hal kiye variants (ginti EDITORIAL-STYLE §6), `[[code-tabs]]`, dry run
      visual, time/space, observations, related, lambai level ke hisaab se (§4); depth script paas.
- [ ] `--mutate` me 95%+ (bache hue mutants equivalent hain, reviewer ne dekha).
- [ ] L3/L4 jahan Python reference time me na nikle: `expected_from: "cpp"` (P35g tak Python hi outputs banata hai,
      isliye tests Python ke hisaab se).

**SQL**
- [ ] SQLite me chalta; stem me result ke columns aur kram saaf; NULL aur ties ka niyam.
- [ ] Datasets: sample, empty, null, ties, duplicates/fewer-rows, many-rows; har galat query kisi dataset par fail.
- [ ] `order_matters` sirf poore tie-break ke saath.

**Aptitude / MCQ**
- [ ] Ek hi sahi option; options ek jaise roop me; har galat option ek asli galti (`distractors`).
- [ ] Quant me solver; variants me har set ka jawab solver se.
- [ ] Samjhaav: Understand → Plan → Solve → Check (Hinglish: Samjho → Plan → Hal → Jaancho); har number dikhaya;
      shortcut sirf jahan sahi.
- [ ] Verbal: passage apna; ek hi jawab defensible.
- [ ] `images` nahi (P18 tak upload refuse karta hai); `reserved: true` sirf checkpoint ke sawaal par.

**Lesson** (owner ke writers [WRITER-GUIDE.md](WRITER-GUIDE.md) aur [templates/](templates/) se likhte hain; har
chapter ka brief [briefs/](briefs/) me, `scripts/content-briefs.mjs` se)
- [ ] why → concept (diagram ke saath) → example → misconception → interview Q&A → summary.
- [ ] Har chalne wala code `expected_output` ke saath runner par sahi; language lesson me hands-on task.
- [ ] Hands-on ke har test ka `group` (samples, minimal, boundary, edge, random): kam se kam 8 test, pehle chaar group
      me 2-2, ek hidden (gate abhi warning deta hai; P07 ke baad error).
- [ ] Quiz samajh jaanchta hai, ratta nahi.

**Project / LLD**
- [ ] Starter build hota, tests fail; solution sab pass; driver ka protocol saaf.
- [ ] Tests me har error message aur edge case; rubric kul 100, AI feedback ≤ 20.
- [ ] LLD: 2+ bhasha, change request ke tests purane solution ko fail karte.
- [ ] Sirf ek bhasha (English): project aur system design par `translations` nahi (Learn par abhi nahi).

**HLD**
- [ ] Scope ke sawaal + maane hue jawab; numbers wale requirements; estimates solver ke saath.
- [ ] 6+ components (must/nice), 2+ deep dives, trade-offs, failure modes, rubric kul 100.

**Sab par**
- [ ] Do bhasha (CONTENT-FORMAT §2h): simple English base, poora `translations["hi-Latn"]`; code, markers aur
      numbers (digits) dono me same; manifest me `languages: ["en", "hi-Latn"]`.
- [ ] Hinglish/English niyam (EDITORIAL-STYLE §3): mentor jaisa, chhote paragraph, key line bold; Hinglish me
      technical shabd English me.
- [ ] Accessibility: har visual/image ka alt; tables me header; rang par nirbhar nahi; code ki bhasha likhi.
- [ ] Mana shabd nahi; bahar ke problem sites ke link nahi; link sirf allowed hosts par (cppreference, Oracle docs,
      Python docs, MDN, PostgreSQL docs, cp-algorithms; baaki host error, L15).
- [ ] Picture sirf jab shabd, table ya dry run kaam na kare; picture me shabd nahi; alt jawab nahi batata. Abhi
      picture wale item publish nahi hote (P20b tak): zaroorat ho to `LOG.md` ke "Pictures needed" me shabdon me
      likho.

## 5. Review ka niyam (owner, F6)

- **Premium:** har item poora padha jaata hai (statement, tests ki list, editorial), phir Publish.
- **Public:** har bundle me kam se kam **10 me 1** item poora padha jaata hai; nayi author/AI ka pehla bundle poora.
  A2Z path ke items poore.
- Sample me ek bhi gambhir galti (galat jawab, copy, galat test) mile to **poora bundle** wapas.
- Reviewer `authoring.review` bharta hai (`reviewed`/`approved`, naam, tareekh).
- Pehle **samples ki manzoori** (ye 70): owner inhe padh kar haan kahein, tabhi bada batch shuru ho.

## 6. Kya abhi publish hota hai, kya nahi ("check karo, publish ruko")

Upload aur gates har v1.1 field lete hain, par Learn har hissa abhi dikha nahi sakta. Isliye launch plan
([PLAN.md](../learn/launch/PLAN.md) M1) ka niyam: **jaancho aur draft rakho; jo Learn nahi dikha sakta wo publish
nahi hota.** M2a (dono bhasha aur dry run Learn par) aur M2b (pictures) tak yahi chalta hai. Publish ka jawab har
ruke item ko `refused[]` me code ke saath batata hai (CONTENT-FORMAT §12):

| Item | Publish | Kab tak |
|---|---|---|
| Hinglish translation wala, traced dry run wala | **Hota hai** (launch preview, owner 30 Nov 2026): Learn English base dikhata, Hinglish aur dry run data me rakhe rehte | Hinglish P19/P24, dry-run player P20a |
| `media` (pictures) wala, ya MCQ jiski `images` library se | `needs_platform` | P20b (M2b) |
| `reserved: true` (checkpoint ka sawaal) | **Hota hai, chhupa hua** (P44): kisi list, search ya Practice me nahi; learner use sirf stage test me dekhta hai. Test tab banta hai jab uske saare sawaal live aur reserved ho, warna report me warning | — |
| `tier: premium` DSA, SQL, MCQ | `premium_unsupported` | P40 |
| `tier: premium` lesson (har lesson me quiz hai, uske sawaal bina lock ke problem bante) | `premium_unsupported` | P40 |
| Free modules ke andar premium lesson, ya unke baad public lesson | abhi nahi rukta (`placement_tier` band) | P38 |

Glossary, `expected_from: "cpp"` aur stages upload me rakhe jaate hain, publish nahi rokte; Learn par apne slices ke
saath (P46, P35g, P38). Checkpoints publish par site par likhe jaate hain (P44–P45): ek hi `id`, dobara import par
wahi test badalta hai, naya nahi banta.
