# Learn design system: code banane ke liye ek hi sach (21 Oct 2026, v4.3: 23 Oct, roop final: 24 Oct)

Ye file batati hai ki Parikshaa Learn **kaisa dikhega aur kaise chalega**, taaki koi bhi session ya account asli code me
**wahi design** banaye. Mock (`docs/learn/mock-v3/app`) is file ka chalta hua namoona hai: jahan ye file aur mock alag
dikhein, **mock sahi hai** aur is file ko theek karo.

- Owner ne manzoor kiya: font + kaala default (20 Oct), 8 roles + 4-eyes (20 Oct), **logo A "Pass"** (21 Oct).
- **v4.3 (23 Oct):** dark me teen parat aur naram card-dhaar (§3), focus bar me ek ⋯ menu (§7), brand ke 6 pal (§8–9),
  har mukhya screen ki 5 haalatein (§9), accessibility aur phone par 40 px touch (§5, §9).
- **Roop final (24 Oct, owner):** Aaj = **A "Ek kaam"**, Profile = **B "Saboot ka kaagaz"** (§7a). Baaki roop (Aaj B/C,
  profile A/C, dono ka v4.2) aur unka switch mock se hata diye.
- **Learn launch ke tukde (29 Nov 2026, PLAN P01, owner ki haan O23 baaki):** padhne ki bhasha ka switch, Shabdkosh,
  Markdown table, paper mat par picture (`--figure-mat`), har layer ka dry-run player, timed checkpoint aur admin ka
  Content (§8 "Learn launch"). Ye P14, P15, P24, P25a/b aur P26+ se pehle owner dekhe.
- Purane docs ki jagah: [../LEARN-V2.md](../LEARN-V2.md) §9 (प mark, indigo + saffron, Noto) ab **purana** hai;
  [DESIGN-V4.md](DESIGN-V4.md) ka dhaancha sahi hai, bas logo aur v4.1/v4.2 ke badlav yahan.
- Link (owner ka, private): https://claude.ai/artifact/LDK6qdh2qKj8WzWYAiN4Zn · Screenshots:
  [mock-v3/screens/](mock-v3/screens/) · README: [mock-v3/README.md](mock-v3/README.md)

## 0. Roop v7 (27 Dec 2026, owner: mock final, "pura mock ... whole website per implement karke live kar do")

Namoona: [mock-v7](mock-v7/README.md). **Jahan ye hissa aur neeche ka v6 ya §2–§5 alag kahein, ye hissa sahi hai.** Bartav (haalatein,
keyboard, accessibility) neeche waala hi hai.

**Kahan lagta hai:** Learn, exam app, contest, phone camera page aur staff console (28 Dec 2026 se). `packages/brand/src/look.css` tokens.css aur learn.css ke
hi naamon ko nayi value deta hai, jab `<html data-look="v7">` ho; `packages/web/src/look.ts` (`useLook`) lagata aur hatata hai, `data-theme` hamesha saath.
Section ke rang aur Learn ke hisse `learn-look.css` me (contest bhi use laata hai). Exam ka theme device ka, jab tak candidate khud na chune. Console `index.html` aur `ThemeSwitch.tsx` se pehenta hai. Purane practice page ka roop nahi badla, sirf logo.

**Exam aur contest me:** "Save & next" neela, "Submit" hara (`--go`), khatam karne ka button saada. Palette ke rang aur shakal computer wale exam jaise hi
(hara jawab diya, laal nahi diya, baingani review), ye na badlein. Contest ka apna rang gulabi (brief, board, result ka sar).

**Console me:** side bar Learn jaisi, har page ka apna rang (`NAV_TONE`, `App.tsx`); naam `BrandName` (exam me bhi); card ke sar ka button daayein; field ke saath ka button usi line par; sign-in aur sign-up Dots ke saath (`components/dots.tsx`).

| Cheez | v7 | Code |
|---|---|---|
| Logo | **P jiska paanv ek hara tick hai**, uske aage poora naam. 100 ka grid, do flat rang (`--mark-p`, `--mark-tick`). Tile par: neela `#2f66ff`, safed P, `#7df0b4` tick | `MarkP`, `LogoMark` (`brand/src/react.tsx`), `Name` (`web/src/learn/logo.tsx`), `index.html`, `web/public/icons/`, `mark`/`brandOf` (`api/src/public-html.ts`) |
| Font | Ek hi: **Instrument Sans**, chaudai 87% file me hi pakki (`scripts/learn-font.py`); code JetBrains Mono. Wazan: 450 likhawat, 500 naam aur button, 600 sheershak. Akshar kheench kar pass nahi (`--tracking-display: 0`) | `brand/fonts/`, `learn-look.css` |
| Page aur dabba | Dark `#000000`, light `#f3f5f9`; dabba `#0b0c0f` / `#ffffff` **ek saaf 1px dhaar** (`--line`) ke saath, kone 14 (`--r`), chhaya nahi. Dabbe ke andar ki rows ke beech halki dhaar (`--row`) | `Box` (`box.tsx`), `.ln-card`, `.pp-card`, `.pk-box` |
| Rang ka matlab | Neela = agla kaam aur link. **Hara = ho gaya, Easy, sahi, On track.** Amber = Medium, laal = Hard aur galat, baingani = Sahayak | `--pen`, `--tick`, `--coin`, `--red`, `--ai` |
| Section ka rang | Har screen, topic aur module ka apna: 11 tone, `.ln-tone.ln-t-*`. `--tb` halki bharaai, `--tb2` gehri, `--te` dhaar, `--tx` us par shabd, `--ti` icon aur bar, `--ts` thos (safed ke neeche). Topic ka rang naam se: `toneFor` | `learn-look.css`, `box.tsx` |
| Side bar | Khidki jitni oonchi, upar naam. Kholne-band karne ka button hamesha upar ki bar ke shuru me; band par icon ke neeche naam. Kram: Today, My Prep, Problems, Courses, Study Plans, Aptitude, Core CS, Mock Interview, Contests, Leaderboard, More; neeche Code editor, Settings, Help | `SideNav`, `TopBar` (`LearnApp.tsx`), `screens.ts` |
| Page ke folder | Course ke chapter, Aptitude / Core CS ke topic side bar me menu ki jagah: `<SideFolders>`; phone par button jo sheet kholta hai | `side-folders.tsx` |
| Phone ki neeche ki patti | Today, My Prep, Problems, Courses, Contests (mock jaisi); band screen chhoot jaati hai. Baaki sab upar wale ≡ menu me | `LearnApp.tsx` `BottomTabs` |
| Read / Practise | Course, plan, sheet, Aptitude, Core CS ek hi dhaanche par: Read me folder side bar me aur padhna, Practise me menu aur ek hi sheet; chunav device yaad rakhta hai | `folder-page.tsx`, `folder-read.tsx`, `folders.ts` |
| Bindu (Dots) | Home ka hero, footer ka naam, login ka panel: ek module, WebGL na ho to bina iske; kam chalti cheezein maangne wale ko ruka hua | `web/public/dots.js`, `home.js`, `learn/dots.tsx` |
| Page ka sar | `PageHead`: naam 25px, ek line, aur daayein kaam ke button. `picture` do to rangeen dabba 62px tasveer ke saath (course, Achievements, Revision) | `page-head.tsx` |
| Chunav ki patti | `Seg`, `.pp-tabs`: chuna hua `--ink` par page ka rang | `learn-look.css` |
| Button | Kone 10, 38 / 32 / 48 oonchai, mukhya flat neela | `learn-look.css` |
| Code jiski pankti dabti hai | `CodeLines`: har pankti ek button, number aur rang Learn ke code jaise; galat laal, sahi hara, dono me nishaan bhi (sirf rang nahi) | `code-lines.tsx` |
| Page ka foot | Ek patli patti, chhote page par khidki ke bilkul neeche | `PageFoot` |

Mock ka data namoona hai: ginti, naam, rating sirf asli data se; jo API me nahi, wo cheez page par nahi.

## 0a. Roop v6 (purana, itihaas ke liye) (26 Dec 2026, owner ki haan: "Terminal P lock karo aur product ka frontend shuru karo")

Namoona: [mock-v6/final.html](mock-v6/README.md). **Jahan ye hissa aur neeche ke §2–§5 alag kahein, ye hissa sahi hai.** Bartav
(kaun sa button kya karta hai, haalatein, keyboard, accessibility) neeche waala hi hai: v6 sirf roop badalta hai. Problem +
compiler + Sahayak aur Code editor ka layout waisa hi rahega.

**Kahan lagta hai:** sirf Learn me. `packages/brand/src/learn-look.css` tokens.css aur learn.css ke hi naamon ko nayi value deta
hai, jab `<html data-look="v6">` ho; `LearnApp.tsx` use lagata aur hatata hai. Isliye exam app, contest aur console ka roop
nahi badla, sirf logo. Naya rang ya naap yahin jodo; component me sirf token ka naam.

| Cheez | v6 | Code |
|---|---|---|
| Logo | **P jo terminal hai**: kandha `>`, pair me hara cursor `_`. Naam ka pehla akshar yahi. 100 ka grid, seedhe kone, do flat rang (`--mark-p`, `--mark-cursor`) | Learn me `MarkP` (`brand/src/react.tsx`) aur `Name` (`web/src/learn/logo.tsx`). **Baaki sab jagah** (exam app, console, tab icon, app icon; owner ki haan 26 Dec) neeli tile par safed P: `LogoMark`, `index.html`, `web/public/icons/`. Bahar ke pages: `mark` aur `brandOf` (`api/src/public-html.ts`) |
| Page | Dark `#000000`, light `#f4f7fd`; card `#0c0e13` / `#ffffff`; side bar aur top bar page ke hi rang ke, bina dhaar | `--bg`, `--surface`, `--page` |
| Neela | `--pen` `#2f66ff` / `#1f57f5`, safed text; mukhya button `--pen-fill` (upar se halka) | `.ln-btn-pri` |
| Section ka rang | Har screen ka ek tone (`screens.ts` `tone`): blue, violet, teal, green, orange, pink, red, gold, slate, navy, sky. `.ln-tone.ln-t-*` se `--tb` (tile), `--tb2` (gehri tile), `--tx` (us par text), `--ts` (thos). Chuna hua item apne rang ka | `learn-look.css` |
| Type | Plus Jakarta Sans (200–800); bade sheershak 800 aur `--tracking-display` (−0.035em), sirf Learn ke h1/h2 aur naam par. Code JetBrains Mono | `--font-sans` |
| Naap | Sheershak 32 (`--text-2xl`), lesson 40 (`--text-3xl`), ek sawaal wala page 52 (`--text-hero`) | |
| Kone | 8 / 12 / 18 / 20 / 26 (`--r-xs` se `--r-xl`); button 38, chhota 32, bada 48 | |

Jaanch: `packages/console/src/tokens.test.ts` v6 ke har text-jode aur har tone ki tiles ko dono theme me 4.5:1 par naapta hai;
`unslop.test.ts` `--tracking-display` ko sirf in do files me chhodta hai.

**Tukde:** (1) neev + shell + My Prep ka pehla page ✅, (2) home ✅ (neeche), (3) shell aur har page mock jaisa ✅ (owner 26 Dec: "same exact clone").

**Page ka dhaancha (har naye page ke liye yahi):**

| Cheez | Kaise | Code |
|---|---|---|
| Shell | Upar poori chaudi bar: naam, search, Focus, theme, Sahayak, streak, naam ke akshar. Side bar mock ke kram me; "More" band; Code editor, Settings, Help neeche. Phone par pehli chaar screens ke tab + More | `LearnApp.tsx`, `screens.ts` |
| Screen ka icon | Phosphor (MIT) ke bhare icon, tile section ke rang ki; ek file me sab. Nayi screen: `scripts/learn-screen-icons.mjs` me naam jodo | `web/public/art/screens.svg` |
| Page ka sar | `PageHead`: naam, ek line, section ka rang, `</>` ka pattern, 3D tasveer (`/art/<naam>.webp`). Ek page par ek hi h1, yahi | `page-head.tsx` |
| Aage ka raasta | `Way`: rangeen tile, naam, teer | `page-head.tsx` |
| Kisi screen ke neeche ka page | Upar sirf "← <screen>" | `Crumbs`, `LearnApp.tsx` |
| Card | `.ln-card` bina dhaar, `--lift`; rangeen card `ln-tone ln-t-*` par `--tb` | `learn-look.css` |
| Button | Goli (`--radius-full`) | `learn-look.css` |
| Page ka foot | Naam, "Get Accepted.", kanooni pages, Help; pehli screen ke neeche se shuru | `PageFoot`, `LearnApp.tsx` |

Mock ka data namoona hai: ginti, naam, rating sirf asli data se; jo API me nahi, wo cheez page par nahi.

**Home aur bahar ke pages (26 Dec):** server ke HTML (`api/src/public-html.ts`, `public-style.ts`), bina script; rang browser ki theme
se. Upar ICPC ka 3D (`web/public/art/icpc-*.webp`, sirf yahi tasveer), dry run ab "What you get in Learn" ke saath, har card apne section
ke rang ka, neeche raat-neela hissa (`--night*`). Site ka naam "Parikshaa" se shuru ho to P hi pehla akshar banta hai aur foot par 3D naam
(`name-3d.webp`); doosre naam wali site par sirf nishaan. **Shabd staff ke hain** (console → Landing and blog); naye shuruaati shabd
`learn-public-defaults.ts` me, jo live site par `landing-on` command se aate hain. FAANG style rounds wala card tabhi dikhta hai jab Study
plans screen khuli ho.

**Home, 2 Jan 2027 ([mock-v8](mock-v8/README.md), owner ki haan):** kram `core/src/learn-public.ts` me: hero, ginti, saat kism ke sawaal
(tab), jaanch, plan, courses, agla kadam, company rounds, projects, labs, Work with AI, battles. Har hissa tabhi dikhta hai jab uski screen
khuli ho aur content ho; "Coming soon" wali cheez home par nahi. Interface English me; sirf hero ("Log kya kahenge? “Selected.”") aur
footer ("Unhe kehne do. Tum code karo.") Hinglish, do line me, `lang="hi-Latn"`. Bindu ka animation wahi, sirf uske neeche ke shabd naye.
Upar ke menu me chaar naam: Problems, Courses, Projects, Mock Interview. Login ke panel me aaj ka sawaal, signup me kya khulta hai.

## 1. Reference kahan hai

| Cheez | File (mock) | Code me kahan jaayega |
|---|---|---|
| Rang, radius, font, motion ke tokens | `mock-v3/app/src/styles/tokens.css` (**poori list yahi**) | `packages/brand/src/tokens.css` |
| Fonts | `mock-v3/app/src/styles/fonts.css` + app ka `package.json` (`@fontsource*`) | `packages/brand/src/fonts.css` |
| Base, kit ke styles | `styles/base.css`, `styles/kit.css` | `packages/brand/src/base.css`, `ui.css` |
| Logo, kit components | `src/ui/kit.tsx` | `packages/brand/src/ui.tsx` (+ `react.tsx`) |
| Learner shell (side bar, top bar, Sahayak pane, `?` sheet, notifications) | `src/ui/shell.tsx`, `styles/shell.css` | `packages/web` (Learn area) |
| Workspace (problem/SQL panes) | `src/ui/focus.tsx`, `src/screens/problem.tsx`, `styles/focus.css`, `work.css` | `packages/web` |
| Code Studio, notebook, interview | `src/screens/studio.tsx`, `notebook.tsx`, `interview.tsx` + unki CSS | `packages/web` |
| Admin shell aur kit | `src/ui/admin-shell.tsx`, `src/admin/akit.tsx`, `styles/admin*.css` | `packages/console` |
| Learn launch: padhne ki bhasha, Shabdkosh, Markdown table, picture | `src/lib/textlang.tsx`, `src/ui/content.tsx`, `styles/launch.css` | `packages/web/src/learn/text.ts` + `TextLang.tsx` (P24), `@parikshaa/brand/markdown` tables + `@parikshaa/brand/figure` (P14), Shabdkosh `LearnWorkspace.tsx` (P46) |
| Dry-run player (array, stack, grid …) | `src/ui/dryrun.tsx`, frames `src/lib/dryrun-docs.ts` (algorithm chala kar, haath se nahi) | `@parikshaa/brand/dryrun` + `describeFrame` in `@parikshaa/core/browser` (P15) |
| Timed checkpoint | `src/screens/checkpoint.tsx` | `packages/web/src/learn/LearnCheckpoint.tsx` (P45) |
| Content (admin) | `src/admin/a-content.tsx` (`AdmContent`, `AdmContentItem`, `VisualPreview`), `akit.tsx` (`ReasonDialog`, `BulkBar`, `Gate twoStep`) | `packages/console/src/components/Content*.tsx`, `content-kit.tsx`, `VisualPreview.tsx`, `MediaLibrary.tsx` (P17, P26–P33) |
| Har screen ki list | `src/screens/registry.ts` (80 routes: 51 learner + mock, 29 admin) | product router |

Mock chalana: `cd docs/learn/mock-v3/app && npm ci && npx tsc -p tsconfig.json && npx vite build && node build-artifact.mjs`
(`npm ci` sirf fonts ke liye, ek baar); screenshots `node shots.mjs <out> <routes> 1440,390 dark en view` (`VAR="state=error"` se haalat; `lab=`, `drill=`, `ivmode=`/`ivphase=` se naye screens ke kadam; launch ke switch README me; `H=1600` focus screen ya drawer ko poora dikhata hai); jaanch `node qa.mjs 320 dark hg` aur `node a11y.mjs 320 dark en` (1440, 390, 320 × dark/light × en/hg).

## 2. Logo (final: A "Pass")

P ka danda hi sunehre tick ki lambi line hai: **taiyari, phir pass**. Dono theme me rang wahi.

```svg
<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
  <rect width="40" height="40" rx="11" fill="#2349E6"/>
  <g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.4">
    <path d="M16 30.5V9.5h6.2a6.1 6.1 0 0 1 0 12.2H16" stroke="#FFFFFF"/>
    <path d="M10.2 25.2 16 30.5" stroke="#FFD84D"/>
  </g>
</svg>
```

- **Rang:** neela `#2349E6`, sunehra `#FFD84D`, safed `#FFFFFF`. Theme ke saath nahi badalte.
- **Banawat:** 40 ka grid, kona 11, line 3.4, gol sire. Har taraf mark ki chaudai ka **chauthai** khaali.
- **Sabse chhota:** 16 px (browser tab). Wordmark `parikshaa` chhote akshar, IBM Plex Sans 650, `-0.02em`.
- **Lockups:** mark + wordmark; product tag (`Learn`, `Admin`) wordmark ke baad chhote badge me. Devanagari wordmark
  `परीक्षा` sirf footer aur certificate me.
- **Favicon aur app icon:** wahi SVG (`index.html`, `build-artifact.mjs` me data URI).
- **Mat karo:** rang badalna, tirchha karna, kheenchna, shadow ya outline lagana.
- Code me: `LogoMark({ size, decorative })` (`kit.tsx`); wordmark ke saath ho to mark `decorative`.

## 3. Rang

Default **kaala** ("Syaahi"); light ("Kaagaz") toggle se, chuna hua `pk4-theme` me yaad. CSS ka shape: light values
bare `:root` par; dark do jagah: `@media (prefers-color-scheme: dark) :root:not([data-theme=light])` aur
`:root[data-theme=dark]`. App `data-theme="dark"` lagata hai jab tak learner light na chune.

| Token | Kaam | Light | Dark |
|---|---|---|---|
| `--page` | Page | `#F6F6F4` | `#000000` |
| `--panel` / `--panel-2` / `--sunk` | Card / utha hua / track | `#FFFFFF` / `#FAFAF9` / `#ECECEA` | `#101013` / `#16161A` / `#1F1F24` |
| `--raised` / `--overlay` | Menu, hover card / modal, drawer | `#FFFFFF` / `#FFFFFF` | `#1A1A1F` / `#1E1E23` |
| `--card-line` | Card ki dhaar (dividers se naram) | `rgba(10,10,12,.08)` | `rgba(255,255,255,.075)` |
| `--sheen` | Card par upar se halki roshni | none | `linear-gradient(180deg, rgba(255,255,255,.02), 0 140px)` |
| `--line` / `--line-2` | Divider / zor wali dhaar | `#E2E2DE` / `#C9C9C3` | `#2A2A2F` / `#3F3F46` |
| `--ink` … `--ink-4` | Text 1–4 | `#0A0A0B` `#43444C` `#5C5E66` `#66686F` | `#FAFAFA` `#C4C4CC` `#A3A3AD` `#86868F` |
| `--pen` | Action, link, focus | `#2349E6` | `#3B62F5` |
| `--red` | Galti, khatra | `#D9352A` | `#FF5D50` |
| `--tick` | Pass, ho gaya | `#13803C` | `#2CCF78` |
| `--marker` | Zaroori (highlighter) | `#FFD84D` | `#FFD84D` |
| `--ai` | Sab kuch AI / Sahayak | `#6A45FF` | `#9F86FF` |
| `--coin` | Coins, streak, chetavani | `#9A5300` | `#FFAB2E` |
| `--figure-mat` | Upload hui picture ke neeche ka kaagaz (safed par bani drawing kaale theme me bhi padhi jaaye; F3 §3.8) | `#FFFFFF` | `#F1F1EE` |

Har rang ke saath `-text`, `-soft`, `-line` (jaise `--pen-soft`) dono theme me. **Niyam:**
- Padhne wala har text 4.5:1 se kam nahi, `--ink-3` aur `--ink-4` bhi (v4.3 me dono theme me har surface par jaancha).
- **Gehraai parat se, dhaar se nahi:** page kaala, card `--panel` + `--sheen` + `--card-line`, menu `--raised`, modal/drawer
  `--overlay`. Dividers aur table lines `--line`.
- Kisi cheez ko "band/locked" dikhane ke liye `opacity` nahi (contrast girta hai); dashed dhaar + `--panel-2` + taala.
- Rangeen bhare hisse par text: `--on-pen`, `--on-tick`, `--on-red`, `--on-ai` (safed hard-code nahi).
- Code ke rang `--code-*` (gutter aur comment bhi 4.5:1). Poori list: `tokens.css`.

## 4. Type

- **IBM Plex Sans** (UI, 400–700) + **IBM Plex Sans Devanagari** (Hindi; Plex ke saath bana, isliye Hinglish aur हिंदी
  ek jaise) · **JetBrains Mono** (code) · **IBM Plex Serif 600** (sirf certificate ka naam, mohar) · **Kalam** (sirf
  teacher ke laal-pen note).
- Scale: body 14.5/1.55 · label 12.5–13 (500) · card title 15 (600) · page title 28–30 (700) · hero 56 (700, −0.03em).
- Number hamesha tabular. Paragraph 68 akshar tak. Bade title bold sans, italic nahi (AI-jaisa look se bachne ke liye).
- **Letter-spacing (15 Dec 2026, TP0 Lane A, owner ki haan baaki):** sirf ek token `--tracking-overline` (0.06em, chhote
  uppercase overline/label par). Heading (h1–h4, page title, hero) par **negative tracking nahi**, `--tracking-display`
  token hata; timer/countdown ke digits par bhi nahi; code aur access code par 0. Mock (`mock-v3/app/src/styles`) abhi
  heading par −0.02em…−0.03em likhta hai: ye usse jaanbujh kar farq hai (unslop: tight heading AI-jaisa look), guardrail
  `packages/console/src/unslop.test.ts`. Owner "na" kahe to token wapas aur mock jaisa; "haan" ho to mock ki styles bhi isi
  niyam par.

## 5. Aakar

- Radius: 6 (chip), 8 (button, input), 12 (card, `.ln-card` bhi), 14–18 (bade panel, modal). Code me sirf `--r-*`/`--radius-*`
  (`tokens.css`); px/rem/% sirf wahan, gol ke liye `50%`.
- Button 36 px (sm 30, lg 44), 600; primary bhara, secondary dhaar wala, ghost sirf hover par. Naap `--btn-*` tokens (`tokens.css`) se; `.ln-btn`, `.ln-card`, `.ln-eyebrow` sirf `brand/src/kit.css` me, aur console ka base `button` bhi yahi naap leta (TP0 Lane B).
- Input 38 px, dhaar `--line-2`, focus par 2 px neela ring + 2 px gap.
- **Phone / touch par** har control kam se kam **40 × 40 px** (button 40, icon button 40, chip/tab/menu row 40); switch aur
  checkbox kam se kam 24 px. List me akele link ko upar-neeche 4 px jagah; vakya ke andar wale link waise hi.
- Table: header uthe rang me, number daayein, row hover halka.

## 6. Motion

- Ek easing: `--ease: cubic-bezier(0.2, 0.7, 0.2, 1)`. 120–280 ms; 360 ms sirf panes ke liye.
- Page aane par 6 px upar se fade (`rise`), cards ki halki stagger (30–40 ms).
- **Aana aur jaana dono:** modal, drawer, menu, toast `usePresence(open, ms)` se band hote waqt bhi animate.
- Tab ki neeche wali line khisakti hai (`.tab-ink`); meter bharta hua aata hai; toast 3 se zyada nahi.
- **Panes:** flex-grow 0.36 s; Sahayak pane column ki chaudai 0 se badhti/ghatti (0.26 s), phone par neeche se sheet.
- `prefers-reduced-motion` par sab band; screenshots (`html.shots`) me bhi.

## 7. Layout

| Layout | Kahan | Niyam |
|---|---|---|
| Learner shell | Today, Learn, Practice, Career, Extras, My space (aakhri do fold hote hain) | Side bar 248 (chhota hone wala, `Ctrl+\`), top bar 56, rail 320 (≥1180 px), Sahayak **push pane** (overlay nahi), phone par neeche 5 tabs |
| Focus bar | Problem, SQL, Studio, notebook, interview | Sirf har minute kaam aane wali cheezein (wapas, title, kaam + timer, panes); bhasha, theme, shortcuts, pichhla/agla ek **⋯ menu** me |
| Workspace | Problem, SQL | **Default 2 pane** (Problem 0.31, Code 0.42, min 300/380); Sahayak teesra (0.3, min 320) `Ctrl+J`/button se, band par wapas 2; beech ki patti khinchti hai; phone par tabs |
| Code Studio | Projects | VS Code jaisa: activity bar, explorer/search/git/tests/steps, editor groups + preview, panel (problems/output/terminal/tests/ports), status bar, `Ctrl+Shift+P`; gutter me badlav ke nishaan, quick fix pehle diff dikhata hai, `Ctrl+I` line par Sahayak (sirf hint) |
| Notebook | Data & ML | Side (Files / Data / Variables + RAM) · cells · Sahayak; runtime: Browser Python (Pyodide) / Parikshaa CPU job / **Colab me GPU** (grade hamesha yahin, chhupa test bahar nahi) |
| Interview | Career | Setup → live (baat + code, Sahayak band) → report (rubric, "hiring score nahi") |
| Admin | Console | Side bar groups, "Viewing as" role, `Gate` (taala + kaun kar sakta), `FourEyes` (wajah + doosri manzoori), audit me sab |

### 7b. AI ke saath kaam: ticket lab, drill, code padhna, interview ke do roop, interview ka format (owner, 24 Oct 2026)

Code: `src/screens/ailab.tsx` (`TicketLabScreen`, `AiDrillBody`, `AiDrillRail`), `src/screens/interview.tsx`; CSS
`src/styles/ai.css`. LEARN-V2 §4c ke AE2, AE3, AE5.

- **Ticket lab** (focus layout): focus bar ke beech **5 kadam ka stepper** (Samjho, Plan, Banao, Viva, Nateeja; ho chuke
  par tick, abhi wala utha hua; ≤1100 px par sirf abhi wale ka naam; phone par body ke upar poori chaudai, har button
  40 px aur `aria-label` me naam). Page wale kadam 1080 px tak, do column (content + 340 px aside), 960 se neeche ek.
  **Banao** = `Panes` (code 0.4, Agent 0.34 `tone: "ai"`, tests 0.26); phone par tabs, Agent pehle. Agent ke jawab me
  **diff card**: file, +/−, aur "kyun" ki ek line bina "Maano"/"Mana karo" band; maana = hari dhaar, mana = dashed. Tests
  ticket-war (tick/cross) + terminal. Plan me jaanch **niyamon** se (AI nahi), dheeli shart peeli. Nateeja par `Moment`
  (stamp LAB · 3/3 · AI-SAATH) aur "hiring score nahi" banner.
- **Galat AI pakdo** (shell layout + rail): upar timer pill aur 3 drill ke gole; code ki **har line ek button**
  (`aria-pressed`, `aria-label` me line), chuni = laal dhaar, theek = hari; daayein card me 4 kadam ki goli-patti aur
  us kadam ka kaam; nateeja `dr-run` (laal/hari). Rail me kismon ke meter.
- **Interview ke do roop:** setup me do bade card (`iv-mode`: bina AI = `pen`, AI ke saath = `ai`); focus bar me daayein
  `Seg` (phone par body me). AI roop me code ke neeche **AI saathi** patti (har prompt report me); report ke har hisse
  me `iv-ev` chip "transcript mm:ss".
- **AI track** (`#ai-track`, `src/screens/aitrack.tsx`): roadmap jaisa khada raasta (`at-path`, baayein 2 px ki line,
  36 px gole: poora = tick, abhi = pen + halki chhaya, band = dashed); har padaav ek card, sar par naam + hisson ki
  goliyan (`at-parts`) + badge; abhi wala khula: do-do card ki tulna (`at-weak` peela sar, `at-good` hari dhaar).
- **AI istemal report** (`#ai-report`): har hissa ek poori chaudai ka card: rang wala icon + **shabd me level** (Mazboot /
  Theek, badh raha / Sudhaar chahiye; number nahi) + 6 hafte ki `Spark`; neeche saboot ke chhote card (2 column tak),
  har ek me kahan se + samay, quote (mono), ek line, aur us pal par teer. Rail me data ke niyam, download, delete.
- **Readiness ke do hisse** (`ReadinessSplit`): ring me kul, neeche do patli patti: buniyaad (`pen`) aur AI ke saath (`ai`),
  wazan likha hua. Aaj ki rail aur company page par.
- **Code padhna** (`#code-read`, AE6, `src/screens/coderead.tsx`, CSS `.cr-*` in `ai.css`): focus layout, ticket lab
  wala stepper (`StepPills`: Padho, Jawab, Nateeja) aur `Panes` (code 0.58, sawaal 0.42; phone par tabs, sawaal pehle).
  Code `Code` component me; jawab ke kadam me line par click se chunav (`.mark` + 3 px pen ki dhaar), nateeje me galti wali
  line `.bad` + laal dhaar. Har click ka keyboard raasta bhi: line ka number likhne ka field, aur "Is file me" ke function
  buttons se code me us line par jaana. Sawaal 1 `.option` + `.radio`; nateeje me har sawaal ek card (sahi tick, galat
  cross, aadha dashed gola `--coin`), phir diff (`bad`/`good`) aur test. FocusBar me "Sahayak band" badge (phone par chhupa).
  Chuni aur galti wali line ke aage likha nishaan ("← aapki chuni" / "← galti"), sirf rang nahi. Phone par line chunte
  waqt har line 40 px. Kadam badle to us kadam ki heading par focus; bina jawab ke Nateeja nahi khulta (pill se bhi), aur
  seedha khule to "namoona jawab" ka banner. Galti ka sandesh batata hai kya chhoota, aur focus wahin jaata.
- **Interview ka format** (`#company` ka tab, AE9, `src/screens/format.tsx`, CSS `.fmt-*` in `career.css`): upar saar
  card (ginti wali heading + role ka `Seg`); har round ek card, baayein 3 px dhaar (bina AI = `pen`, AI ke saath = `ai`,
  pata nahi = dashed `--line-2`) aur `.rn` gola (pata nahi = `.rn.unk`, dashed); daayein **AI ka badge** (`pen` BotOff /
  `ai` Bot / saada CircleHelp) aur zaroorat ho to `coin` "naya" badge. Har tathya `dt`/`dd`; `dd` ke neeche **source chip**
  (`.fmt-src`: kism ka icon tick rang me, chhota naam · tareekh; 90 din se purana = dashed + `coin` "purana ho sakta").
  Chip ek button hai: neeche source ki list me us source par le jaata. Round ki lambai/jagah, AI ka badge aur "naya" badge
  ka bhi apna source ("Round aur AI ka niyam:" wali line); jo round sirf purane source par tika, uski ginti saar me.
  **Niyam:** source ke bina koi tathya nahi; chhupe tathyon ki sirf ginti, unka text kabhi nahi. Neeche source ki list
  (icon ka dabba, naam, kaise jaancha, tareekh). Phone par fact ek column, badges gole ke neeche.
- **Niyam:** in screens par kahin "hiring score" nahi; AI ka har sujhaav record; maanne/mana karne ki wajah zaroori;
  chuna hua AI tab/toggle `--on-ai` text ke saath.

### 7a. Aaj aur profile: chune hue roop (owner, 24 Oct 2026)

**Aaj = A "Ek kaam"** (`src/screens/today.tsx`: `AajBody`, `AajRail`; CSS `v43.css` `.af-*`, `.agenda`). Agla kaam sabse
upar aur sabse bada; baaki ek chhoti list. Sab ek saath barabar zor se nahi bolta.

1. **Sir:** tareekh · din 38/90 (eyebrow), "Shubh sandhya, Aarav." aur usi heading me halki line "4 kaam baaki, lagbhag
   105 min"; daayein ek hi badge ("2 din aage").
2. **Abhi wala kaam** (`.af-now`, pen ki halki roshni wala card): "Abhi · kaam 2/5" + minute; kaam ka naam (display 28);
   verdict badge + ek line kyun; galat line `PenCircle` ke saath; **Jaari rakho** (pri, lg) aur **Fail kyun? Poochho** (ai);
   neeche har kaam ki ek patti, abhi wali dheere dhadakti hai (reduced motion me ruk jaati hai).
3. **Phir** (card): baaki kaam, har line par check, kaam ka icon, naam + meta + level, minute, aur teer wala link
   (`aria-label` me kaam ka naam). Neeche "Bhaari din? Halka karo" → `LighterModal` → `DayMoment` (plan halka / chhutti
   me streak bachi / sab poora).
4. **Rail:** "Is hafte" (readiness ring + streak aur freeze), "Aage" agenda (aaj ka problem timer, sprint test, weekly
   round, semester exams). Phone par sir ek ke neeche ek, dono button ek line me 44 px, rail page ke neeche.

**Profile = B "Saboot ka kaagaz"** (`src/screens/profile.tsx`: `ProfileBody`, `ProofSheet`, `ProfileRail`; CSS `.ps-*`).
Profile dashboard nahi, ek **document** hai jo HR ek nazar me maan le: har line batati hai kya jaancha, kaise aur kab.

1. **Upar:** "Aapki profile" + "HR aapke link se yahi kaagaz kholta hai"; buttons: **HR ko share karo** (pri, `ShareModal`),
   Resume PDF, HR ki nazar se, Edit.
2. **Tabs:** Saboot ka kaagaz · Coding sites · Projects · Profile card (card ka tab HR ki nazar me nahi).
3. **Kaagaz** (`article.ps-sheet`): upar pen rang ki patti; letterhead (logo, *Verified profile* serif italic, No.
   PK-…); pehchaan (avatar, naam serif 32, ek line, college + CGPA, shahar + join; phone sirf maalik ko); Pramaan ka
   `Stamp`; table (skill/record, level, saboot, kaise jaancha, kab; tick = jaancha, dashed gola = khud bataya, halka
   rang); pichhle 26 hafte ka practice heatmap; neeche haath se "Parikshaa ne jaancha" + QR aur link.
4. **HR ki nazar:** upar banner + "Apne view par wapas"; phone, buttons aur card tab chhupe.
5. **Phone:** table ki har line ek label wala chhota card (`td::before` me `data-label`), stamp chhupa, tabs side me
   scroll.

## 8. Components

- **kit.tsx:** LogoMark, Logo, Diya, Tick, Hl, PenCircle, PenNote, Stamp, Badge, Kbd, Level, Avatar, SampleNote, Skel,
  Empty, usePresence, Tabs, Seg, Toggle, Check, Menu, Modal, Drawer, CountUp, Meter, Ring, Donut, Spark, LineChart, Bars,
  Heatmap, Code, PageHead, Card, Stat.
- **focus.tsx:** FocusBar, PaneToggles, Panes, PaneHead, usePanes. **shell.tsx:** Shell, CommandPalette (`Ctrl+K`),
  KeySheet (`?`, `G`+akshar), notifications drawer, ThemeButton, LangButton. **sahayak.tsx:** SahayakPanel (contexts:
  problem, sql, notebook, lesson, studio, general).
- **v4.3:** `Moment` (kit: Diya + ek haath ki line + kabhi stamp), `ui/states.tsx` (`StateBody` khaali/loading/error,
  `FirstCard` pehli baar, `OfflineBanner`), FocusBar ka `more` (⋯ menu). Sirf mock: `lib/variant.tsx` (`useVariant`: haalat, lab/drill
  ke kadam, interview ka roop/kadam; roop ka switch 24 Oct ko hata) aur `StateFab` (haalat ka switch), product me nahi jaayenge.
- **akit.tsx (admin):** `Gate` ko icon-only button par `label` dena zaroori. AdmHead, Gate, FourEyes, RowMenu, Toolbar, Pager, useSelection, Status, Masked, useFirstLoad,
  SkelRows; Learn launch me `ReasonDialog`, `BulkBar`, `useTotp` (neeche).
- Har component ki haalatein (hover, focus, disabled, loading, khaali, error) `#brand` page par dikhti hain.

### 8c. Leaderboard aur discussion (TP2 lane B, 23 Dec 2026)

Dhaancha TUF-STUDY-DEC §5, §8 aur §13 jaisa; shabd, rang aur drawing hamare. Classes `.lb-…` (`web/src/learn/learn-social.css`, console
`components/learn-social.css`).

- **Top three:** 860 px (container) se upar teen seedhiyan, pehla beech me; unchai rank se (barabar rank, barabar seedhi), upar 4 px line
  (pehla `--coin`, baaki `--line-2`). Usse kam par teen card, phir table. Gol nishaan me board ke naam ke akshar; photo, taj ya medal nahi.
- **Table:** Rank, Learner, Points, Days; apni row `--pen-soft`. Neeche **apni jagah ki patti hamesha** (rank na ho to "–" aur ek line ki
  kya karna hai), `--pen-line` dhaar. Points hamesha `--coin`.
- **Post:** gol nishaan (`L2` = Learner 2), naam, tareekh, tag (`You`, `Team`, `Solution`), text, phir Like / Reply / ⋯. Jawab ek hi star
  par, baayen 2 px line. Learner ka likha heading ya callout page jaisa nahi dikhta (`Markdown userText`), link ke saath uska host.
- **Solution:** band ho to taale wali patti (text server se aata hi nahi); khula ho to bhi "Show solution" ke peeche.
- **Likhne ka dabba:** Write / Preview, "This gives away a solution" (code ho to khud tick), aur saaf line ki naam kaise dikhega.
- **Naam aur ginti:** number har thread me naye sire se (list ke upar ek line ye kehti hai); thread ka naam screen reader ko uske pehle shabd bhi deta hai.
- **Console Moderation:** upar char tab (Discussion, Interview write-ups, Success stories, Peer solutions), Discussion ke andar Reported / Held / All /
  Muted. Home par report ho to `Banner` (warning) aur "Open Moderation". Learn settings me leaderboard ya discussion chalu karte waqt pehle poochta hai; band karte waqt nahi.

### 8d. Bahar ke pages (landing, blog, pricing, hall of fame, legal; 24 Dec 2026)

Server ka HTML (`api/src/public-html.ts`), bina script. Rang `public-style.ts` me, yahin ke tokens se (test pakadta hai); font wahi
woff2 files (`public-fonts.ts`, `/site/-/fonts/…`), `font-display: optional`: font time par aaya to wahi, warna us view me same chaudai ka stand-in
rehta hai aur agle page par font cache se aata hai. Beech me kabhi badalta nahi (`swap` nahi), isliye kuch khisakta nahi.

- **Hero:** 900 px se do column; daayein asli dry run (`public-scene.ts`): program ke apne kadam se bana, ek baar chalta (5 s se kam),
  aakhri kadam par rukta. Reduced motion par seedha aakhri kadam. Lit line `--marker-soft` + 3 px `--marker`.
- **Cards:** 12 column me har row poori bharti (`widths`), icon side bar wala, poora card ek link, heading par underline nahi.
- **Sections:** ek chhod kar ek alag zameen; ant ka hissa logo ke neele par, sunehra tick. Landing ke header/footer me plans, referral,
  hall of fame kabhi nahi; staff chahe to button de.
- **Bikri na ho:** Plans par sirf "sab khula free hai" + ek button; referral par koi vaada nahi. Plus chalu ho par koi plan na
  ho to "sab free" nahi likhte (aage ke lesson band hain), sirf "abhi koi plan nahi". Console preview staff ke shabd phir bhi dikhata hai, ek note ke saath.
- **Dry run ka sach:** output aur "Sample passed" tabhi, jab `cout` wali line lit ho. Staff ke apne program par koi result nahi likhte. Khaali blog par sirf ek button.
- Lambai `em` me, `ch` nahi (`ch` font ke saath badalta hai).

### 8a. Learn launch ke components (29 Nov 2026, PLAN P01; owner ki haan O23 baaki)

Mock me `#problem`, `#editorial`, `#lesson`, `#apt-set`, `#checkpoint`, `#adm-content`, `#adm-content-item`; shots
[mock-v3/screens/launch/](mock-v3/screens/launch/). Sab tokens aur kit se; Tailwind/shadcn nahi; har shabd `t(en, hg, hi)`.

- **`TextLangSwitch`** (`ui/content.tsx`; product `packages/web/src/learn/TextLang.tsx`, P24): label "Padhne ki bhasha"
  (`Seg` ka group naam) + `English | Hinglish`. **UI ki bhasha aur padhne ki bhasha do alag cheezein**: default UI se
  (`en → en`, `hg`/`hi → hi-Latn`, Devanagari content abhi nahi), chuna hua `localStorage["parikshaa.learn.text"]` me
  (try/catch), aur ⋯ menu me UI bhasha badalne par wo yaad mit jaati hai. Sirf tab dikhta jab item me dono bhasha hon.
  Jagah: lesson me eyebrow ke daayein (phone par title ke neeche), workspace aur SQL me Problem pane ke `PaneHead` me
  tabs ke daayein (`compact`: `EN | HG`, naam "English (EN)"); **phone (≤ 600 px) par** pane ke sir me nahi (wahan
  tabs dhak leta tha), statement ki tool row me Shabdkosh ke saath, aur Problem pane ke tabs bina icon (aur bina
  "chhupao" `<`, jo phone tabs par kuch nahi karta) taaki 320 par teeno poore dikhein; aptitude me `.qcard` ke sir me
  (chuna option index se bacha rehta), editorial me eyebrow ke saath. **`lang` sirf content par** (title, statement,
  examples, options, caption, alt; `en` / `en-IN`), us wrapper par nahi jisme UI ke shabd bhi hon (Hints, Shabdkosh
  toggle, "Sawaal 4 / 10", player ke buttons), warna Hindi UI ke Devanagari shabd `en-IN` aawaz me padhe jaate (WCAG
  3.1.2). Switch ke baad focus wahi. Code kabhi nahi badalta.
- **`OneLangNote`** (F1-A5): ek bhasha wala item = shaant "English" pill. "Ye abhi sirf English me hai." `.ln-faint`
  line sirf tab jab learner ne khud Hinglish chuna; warna session me ek baar band hone wala note. **`intended`**: jo
  item jaan-boojh kar English me hai (S3 checkpoint) us par sirf pill, "abhi" kabhi nahi (anuvaad aane ka vaada nahi);
  checkpoint me saath ki line: "Checkpoint ke statement English me hote hain: matlab ke liye Shabdkosh chalu karo".
  **Bana (STAGING-FINISH 2D, 4 Dec 2026):** `packages/web/src/learn/text-lang.ts` (`useTextLang`, `langOf`) +
  `TextLang.tsx` (`TextLangSwitch`, `OneLangNote`, apna chunk). UI ab sirf English hai (faisla 5), isliye default
  hamesha English; Hinglish sirf learner ke chunne se (switch ya onboarding ka level wala sawaal), aur "session me ek
  baar" wala note isliye kabhi nahi banta. Phone = kit ka `PHONE_QUERY` (≤ 860 px): wahan `EN | HG` (naam
  "English (EN)"); `compact` pane ke sir ke liye. Ek bhasha wale item par `.ln-badge` pill `--sunk` par. Switch ki
  nayi bhasha load na ho (timeout, 5xx; `data.tsx` `useReading`): jo dikh raha tha wahi rehta (chuna option bhi),
  choice pichhli bhasha par laut-ti, aur page ke upar error line "Hinglish did not load, so this stays in English.
  Try again in a moment.". Ek bhasha ki copy 5 min taaza (`staleTime`), to wapas switch par dobara nahi padhte.
- **Shabdkosh** (`GlossaryToggle`, `GlossaryList`, `Term`; product P46): statement ke upar `Toggle` "Shabdkosh"
  (English UI me "Glossary"); chalu par statement ke shabd par dotted `--pen` underline aur ek `--panel-2` dabba
  (baayein 3 px `--marker`) jisme `dt` mono shabd, `dd` matlab **padhne ki bhasha me**. Checkpoint ke English statements
  ke saath bhi.
- **Markdown table** (`MdTable`; product `@parikshaa/brand/markdown`, P14): GFM pipe table elements se (HTML kabhi
  nahi), `role="region"` + naam + `tabIndex=0` wala overflow dabba (phone par andar hi side scroll, page nahi), sir
  `--panel-2`, pehla column `--ink` 560, baaki `--ink-2`, number daayein.
  **Bana (142s, 3 Dec 2026):** `.md-table` (`brand/src/base.css`), dabba `--surface` par, sir `--surface-2`, pehla column
  `--text` medium, baaki `--text-secondary`; `:-:` → `md-c`, `--:` aur sirf-number column → `num` (daayein). Naam column
  headings se (hamara koi shabd nahi; ek text me 2+ tables ho to aage number). Khaali corner ho to har row ka pehla cell
  `th scope="row"`.
- **`Figure`** (product `@parikshaa/brand/figure`, P14): picture **paper mat** par (`--figure-mat`, `--card-line` dhaar,
  radius 12, 8 px padding); poori picture ek button "Picture bada karo: <alt>" jo `Modal.full` me khulti (Esc, focus
  wapas); hover/focus par kone me zoom ka nishaan (touch par hamesha). Caption `--ink-3` 12.5/1.45, 68 akshar tak.
  Haalatein: loading = picture ke shape ka `--sunk` skeleton; fail = dashed `--panel-2` dabba, "Picture load nahi
  hui", alt, **Phir se try karo**; chhupi = alt italic. Picture me shabd nahi, shabd caption me (translate hota hai).
  **Alt batata hai kya dikhta hai, jawab ya niyam kabhi nahi** (pattern wale sawaal me har square me kya hai, "dot
  ghadi ki disha me ghoomta" jaisa niyam nahi; warna screen reader wale ko jawab mil jaata). Zoom ka nishaan
  `--raised` + `--ink` + `--line-2` (raw rang nahi).
  **Picture option** (`PicOption`): letter + mat par picture (160 px tak), naam = letter + alt (padhne ki bhasha ka
  `lang`); jawab ke baad letter ke saath **icon + shabd** (`Tick` + "Sahi", `X` + "Galat"), naam me bhi; sirf dhaar ka
  rang kabhi nahi.
- **`DryRun`** (`ui/dryrun.tsx`; product `@parikshaa/brand/dryrun`, P15): `figure role=group`
  `aria-roledescription="dry run"`, focus ho sakta (← → Home End, Space/K), andar `.paper-grid` par SVG (seeded wobble
  dabbe, Kalam sirf label, number mono), vars ke chips (badla hua `--pen-soft`), caption patti (`Kadam 4 / 11`, done par
  hara; swipe sirf yahin), controls: Pehla, Pichhla, Chalao/Roko, Agla, Aakhri + slider (`aria-valuetext`), raftaar
  `Seg`, caption `EN | HG` `Seg`, **Table** (har kadam `<table>`), **Code** (kadam ki line `.mark` + "◀ line 7"),
  **Bada karo** (`Modal.full`). Haalatein: ek frame me ek hi `active` (hatch + 2.4 px + ▲), `compare` dashed pen,
  `done` tick-soft + ✓, `muted` sunk + grey hatch. Layers: array (pointer naam ke saath khisakte), stack (upar "top"),
  grid (row/col label, deewar = muted; kadam deewar par ho to "abhi" jeet-ta hai: hatch + ▲ + shabd "deewar").
  Container ≤ 480 px: 5 buttons 40 × 40 ek line, slider alag, baaki niche. **Drawing 0.6 se chhoti ho to doc ka
  `narrow` layout** (layers ek ke neeche ek: array upar, stack/output neeche, ≤ 310 chauda), isliye 320 px phone par
  poora drawing 0.75+ par dikhta, scroll nahi; jis doc ka narrow nahi wahi 0.75 par side scroll: har marked cell, har
  pointer aur stack/output nazar me, chhupe kinare par `--panel` fade aur "Poora dekhne ke liye side me scroll karo".
  **Keys sirf tab jab player khud focus me ho**: code panel, table ya side-scroll drawing me ← → us dabbe ko scroll
  karte (WCAG 2.1.1), button/slider par wahi jo wo control karta. **Table** `aria-pressed` toggle, **Code** disclosure
  (`aria-expanded` + `aria-controls`); "on" ka roop `--sunk` + `--line-2` + mota shabd. Table me abhi wali row khud
  dabbe me nazar me (page nahi hilta), "▶" + mota number, sirf rang nahi. Screen reader ke vaakya har bhasha ke poore
  template ("Kadam 1, 5 me se", "L 0 par", "C++ me line 7"), English kram me jode shabd nahi. Drawing ke andar ke shabd
  ("top", "khaali", "deewar") caption ki bhasha me. Console me caption ki bhasha bahar se (`cap` prop, player ka
  apna `EN | HG` tab chhupta). Autoplay khud nahi; tab chhupne ya player bahar jaane par rukta; screen reader ko sirf
  haath se badle kadam bataye jaate. Look ke niyam: [VISUAL-STYLE.md](VISUAL-STYLE.md) §0.
- **`Modal` / `Drawer`** (kit): khulte hi focus close button par (pehle wala element yaad), Tab aur Shift+Tab andar hi
  ghoomte, Escape sirf sabse upar wali parat band karta (drawer ke upar "Bada karo" dialog: ek Escape = sirf dialog),
  band hone par focus wapas usi par jisne khola ("Bada karo", picture). Close ka naam `t()` se ("Band karo").
- **`Level`**: paanch seedhi, chhota roop **L0–L4** (PROBLEM-STANDARD: L0 Basics, L1 Easy, L2 Medium …), lamba roop
  "Aasaan", "Beech ka"…; ek hi item har jagah ek hi level (Valid brackets = Aasaan = L1, 20 test ka minimum).
- **Checkpoint timer** (`CheckpointTimer`, `screens/checkpoint.tsx`; product P45): focus bar ke beech `role="timer"`
  pill (bacha samay tabular, "baaki · server ki ghadi", neeche patli patti `--pen`); 10 minute se kam par `--red-soft`
  **aur** `TriangleAlert` + "10 min se kam" (sirf rang nahi); 10, 5 aur 1 minute bache par ek polite live region bolta.
  **Set submit karo** pehle ek dialog: kitne sawaal abhi accept nahi, kitne MCQ bina jawab, ghadi par kitna samay, "iske
  baad jawab nahi badal sakte" (Kaam jaari rakho / Abhi submit karo). Haalatein (mock ke 13 core screens me): offline
  par "Ghadi server par chalti rehti hai; code is device par save hai; submit ke liye net chahiye".
  Phone par focus bar ka beech chhupta hai, isliye timer body ke upar poori chaudai me. Screen: niyam (7 sawaal, 20 MCQ,
  2 ghante, pass 5/7; ghadi server ki, Sahayak band, scoreboard nahi, padhna kabhi band nahi) → live (baayein sawaalon
  ki list: haalat icon + chhupa shabd, abhi wala `aria-current`; daayein sawaal English me + Shabdkosh) → nateeja (pass:
  agla stage "taiyaar"; chooka: 2–3 chapter ka repair ka raasta + alag set ke saath retake).
- **Content (admin)** (`a-content.tsx`): `FigureStrip` (har ginti ek filter button, `aria-pressed`), labelled `<select>`
  wala `Toolbar` (Type, Track, Level, Tier, State, Language, Source), haalat ke badge `.cstate` (Checking ghoomta icon,
  Draft, Live, Live · vN ruka, Unpublished dashed, Retired + archive, Removed laal), bhasha ke chip `EN` `HG` (kami =
  dashed `--coin` "HG nahi", opacity nahi), phone (≤ 860 px) par har row label wala card. Item page ke tabs: Overview
  (checks ki list gate ke naam se), Edit (`Form | JSON` aur `English (base) | Hinglish`), Preview ("Solve ke baad
  dikhta" divider ke neeche player), Tests (group-war coverage, level ka minimum), Versions (Compare: `+`/`−` aur rang),
  Activity. **VisualPreview** `Drawer.wide`: chaudai `Computer | Phone 390`, code bhasha, **caption ki bhasha** (drawer
  ka apna `Seg`, player ka `EN | HG` chhupa; learner ki `parikshaa.learn.text` kabhi nahi likhta); har frame chhota
  aur dono bhasha ke caption; trace report (hits loop me gine, kept = frames); code-sync table. Preview tab me bhi apna
  "Preview ki bhasha" `Seg`. Bulk upload ki report me har picture: thumbnail, key (mono), W × H · KB, EN aur HG alt;
  HG alt na ho to dashed `--coin` "HG alt nahi" aur item `media` gate par fail. Media: `DropZone`, mat par thumbnails,
  alt har bhasha me (kami = laal), Block = 4-eyes. Approvals: maangne wala Approve nahi dekhta, "Wapas lo" dekhta.
  **Paanch haalatein** (F4 §3.11): pehli baar ("Abhi koi content nahi" + Bundle upload + Naya item), koi match nahi
  ("In filters se koi item nahi milta" + Filters hatao), loading (skeleton rows), error (`Banner`: kya fail hua, "kuch
  nahi badla", Phir koshish, ref), checking (row par ghoomta badge); item page: loading, error, "is address par koi
  item nahi".
- **`Gate` "Two-step sign-in chahiye"** (`akit.tsx`, F4-A2): `twoStep` wale kaam (publish, review, hatana, export) role
  hone par bhi bina TOTP ke band: `KeyRound` icon (`--coin`) + tooltip "Two-step sign-in chahiye: Account settings me
  chalu karo", aur page par ek `--coin` banner. Mock switch `totp=off`.
- **`ReasonDialog`**: kya hoga, kis par asar, wajah (zaroori, kam se kam 10 akshar, audit me), tab tak button band;
  retire jaise kaam `dang`. **`BulkBar`**: "N chune", "Saare N chuno (600 tak)", kaam, Hatao; phone par lapet jaata.
  **`FourEyes`**: wahi purana, ab content hatane aur picture block karne par bhi.
- **Courses page aur course page** (owner, 1 Dec 2026; `packages/web/src/learn/courses.ts`, `LearnCourse.tsx`):
  Courses page mock ka `#courses` hai: `PageHead` ("Jo bhi poocha jaayega, seekho."), ek-ek karke dabne wale chips
  (`.lc-chip`, mock ka `.chip`) aur kitab ke cover wale cards ki grid (`.lc-cover`, mock ka `Cover`). Cover ka rang kind
  se: track `--pen`, bhasha ke course `--coin` (mock jaisa: Kaagaz me gehra amber safed text ke saath, Raat me
  `--on-coin` gehra text), DSA `--info-solid`, CP `--ai`; card ka meter bhi cover ke rang me (mock ka `--mc`). Pattern
  bhasha se: C++ grid, Java dots. Label, spine aur pattern ke `--cover-*` tokens dono theme me ek jaise (cover chhapi hui
  cheez hai); kone ka text tone ke on-rang (`--on-*`) me, apne rang ki patti par, taaki pattern uske peeche na aaye.
  Card poora ek link: hover par sirf cover uthta hai, underline nahi. Naap §4 ke: chip 12.5 (`--text-label`), page ki
  sub-line 14.5 (`--text-read`), card title 15 (`--text-card`); header ke neeche 24 + 24, chips se grid 24. Sirf wahi
  course dikhta jisme kuch publish hua ho. Course page har course ke liye launch ka Course screen hi hai (uske stage,
  "Jald aa raha"); tab aur crumb me course ka apna naam.

### 8b. Engagement: streak, badges, inaam (TP2 lane A, 23 Dec 2026)

Dhaancha TUF-STUDY-DEC §2 aur §13 jaisa; drawing, shabd aur rang hamare. Kit: `brand/src/engage.tsx` + `engage.css` (alag entry, sirf
lazy pages load karte). Learn ke hisse `.la-…` (`learn-badges.css`), console ke `console/…/learn-badges.css`.

- **`BadgeMark` (mohar):** gol chhalla (2 px syaahi) + andar patla chhalla + 24-grid ki line drawing, ginti ho to mono number.
  Syaahi `pen` / `tick` / `coin` / `ink`. Nahi mila: dashed chhalla, `--ink-4`, aur haalat **shabdon me** saath. Drawing sirf naam se
  (`ENGAGE_ARTS` = core `BADGE_ARTS`, 22); upload nahi. Koi dhaal, medal ya ribbon nahi. Naap 40–112.
- **`Popover`:** jis button ne khola uske neeche, 320 px, `--raised` + `--line-2` + `--shadow-lg`; modal nahi, Escape focus wapas deta,
  bahar dabane ya focus jaane par band. 720 px se kam par page ki chaudai, dono taraf 16 px.
- **`WeekStrip`:** Som–Ravi, 32 px gol: raha `--coin-soft` + aag, chhutti `--pen-soft` + barf, chhoota dashed, aaj ke chaaron taraf
  chhalla; har din ka naam aur haalat screen reader ke liye.
- **`MilestonePath`:** `<ol>`; 960 px se upar 4 ek qataar me, agli qataar ulti (raasta mudta), neeche ek seedhi line baayen. Pahunche
  padaav `--coin-line` + theek line, aage wale dashed + taala; gift ka nishaan sirf tab jab staff ne cheez jodi ho.
- **Streak button:** `.ln-top-streak` ka hi dabba; aaj rakha to aag bhari hui, nahi to khaali; naya badge ya bachne layak kal = 8 px `--pen` bindu.
- **Shabd:** streak, day off, badges, milestones, rewards. Naya badge **notice line** se bataya jaata, 7va Moment nahi; confetti nahi.
- **Achievements ke tab:** Leaderboard, Badges, Rewards (§13 ka kram); bina tab ka pata hamesha Badges kholta. Band feature ka tab hota hi nahi.
- **Home ka "Next goals" card:** agla milestone aur sabse paas ka badge (dashed mohar, 44 px), har ek `Meter` ke saath; jo na mile woh hissa nahi.
- **"What's new":** beech ka Dialog (32 rem), blur nahi; upar `--pen` line wala label, drawing, 1–3 page, bindu + "Page n of m"; phone par
  neeche. Ek learner ko ek baar, kisi doosre dialog ke upar kabhi nahi.

### 8c. Naya kya hai: ginti (24 Dec 2026)

- **`NewCount` (`learn/news.tsx`, `.ln-new`):** `--pen` par `--on-pen`, 20 px ki goli, 99 ke baad "99+"; My reports aur My posts ke
  naam ke aage, phone ke menu me naam ke neeche. Patli side bar, phone ka menu button aur "More" tab par `corner`: 16 px, icon ke kone par.
  Group band ho to jod uske naam par. Zero ho to kuch nahi dikhta. Screen reader ko hamesha "My reports 2 new".
- Ginti `GET /me` ke saath aati (alag request nahi) aur sirf padhne se jaati: report khulne par, thread ka aakhri jawab screen par aane par.
- **"New replies"** wahi goli shabdon me: My posts ki row aur thread ke jawabon ke upar.

## 9. Niyam jo har screen par lagte hain

- **Verified vs khud bataya** hamesha alag; har bahar ke number ke saath "kaise jaancha" (judge, official API, OAuth,
  bio me code). Password kabhi nahi.
- **Sahayak:** Seekho mode me hint aur sawaal, poora hal nahi; contest, mock, Pramaan aur interview me band; liye hint
  submission par dikhte; "galat ho sakta hoon" likha rehta. Quick fix lene par "madad li" note.
- **Sample data** par "sample" likha; nakli testimonial, user ginti ya company logo nahi; daam `₹[...]` jab tak owner tay
  na kare.
- **Share links:** ek company ka link expiry ke saath; HR kya dekhe learner tay kare; har view ka log; phone default
  chhupa.
- **Bhasha:** har text `t(en, hinglish, hindi)`; Hinglish default; code code hi rehta hai.
- **Bhasha, 3 Dec 2026 se (owner ka faisla 5; tracker 142u, lane 1C), upar wali line ki jagah:** Learn ka UI sirf
  English (`useLearnLang` hamesha `en`; ⋯ menu aur onboarding me bhasha nahi; app ki Hindi Learn tak nahi pahunchti).
  `t()`/`Tri` rehte, Hinglish/Hindi strings ka codemod saari waves ke baad. Content ki bhasha alag (padhne ki bhasha,
  `TextLangSwitch`); jo learner padhta hai (lesson, statement, editorial, quiz, hint, note, Sahayak ka jawab; sample
  aur test ka input/output, SQL tables, editor ka starter, learner ka code aur input) uske wrapper par `data-content`,
  taaki UI ki jaanch (STAGING-FINISH §9 T2) content ko chhod sake.
- **AI "Soon" (owner ka faisla 4; tracker 142t, lane 1C):** jab tak API `ai: "soon"` kahe (ya `ai` na bheje), Sahayak
  ke har raaste (side bar, top bar, phone tab, workspace pane, "Ask why it fails", lesson ka "Ask Sahayak") par chhota
  `.ln-soon` tag "Soon" (`--ai-line` border, `--panel` par `--ai-text`; button hover/on aur chune hue AI pane tab par
  `currentcolor`), naam ke theek baad `--space-2` ki doori par: button ka apna gap, aur jahan control khud ek row nahi
  (phone ka neeche wala tab, workspace ka phone pane tab) wahan `.ln-soon-pair`. Tag apne control se bahar kabhi nahi
  jaata: Aaj ke "Resume" aur "Ask why it fails" phone par ek line me tabhi jab dono poore aayen, warna har ek apni line
  me, aur phone par tag wala button jagah kam ho to apne shabd agli line me le jaata; neeche ke tabs barabar, bas
  "Sahayak Soon" wala tab apne naam se patla nahi hota (`minmax(min-content, 1fr)`, tabs ke beech `--space-1`; 300 px
  se kam par paanch tabs me tag naam ke neeche); side bar me tag ke rehte "Ctrl J" ka key cap nahi (dono ki jagah
  nahi, shortcut `aria-keyshortcuts` me rehta). Workspace ka phone pane tab bhi yahi tag dikhata (kit `PaneDef.tab`;
  naam "Sahayak Soon"; 360 px se kam par tabs paas-paas), patli side bar ka tooltip "Ask Sahayak · Soon". Pane/sheet me
  ek card:
  Sparkles mark (`--ai-soft`), "Coming soon in paid plan", Sahayak kya karega, aur hare dabbe me "Every course, lesson,
  problem and editorial is free now". Credits, "Get credits" link aur likhne ka dabba nahi; tutor se koi jawab nahi
  maanga jaata. Author ka hint 1 free khulta; hint 2+ "Hint n · Coming soon in paid plan" (button nahi). Faisla
  overview ka `ai` karta: tutor history ka `nextHint.soon` "soon" jod sakta, hata nahi sakta.
- **Keyboard:** `Ctrl+K`, `Ctrl+J`, `Ctrl+\`, `?`, `G` phir akshar; Studio me `Ctrl+Shift+P`, `Ctrl+B`, ``Ctrl+` ``, `Ctrl+.`, `Ctrl+I`.
- **Khaas pal (Moments), sirf 6:** pehla AC kisi pattern par, streak bachi (freeze), Pramaan pass, plan halka hua, HR ne
  profile kholi, contest me naya best; aur din ka kaam poora. Kahin aur Moment nahi, warna khaas nahi rehta. Confetti nahi.
- **Har mukhya screen ki 5 haalatein** (mock me 13 learner screens, checkpoint bhi; admin Content ki apni): pehli baar (3 kadam ka card), khaali (Diya + ek agla kadam),
  loading (page ke shape ka skeleton + likha hua "load ho raha hai"), error (kya hua, "aapka kuch nahi gaya", phir koshish,
  reference), offline (patti; padhna-likhna chalta rahe, submit aur Sahayak net ka intezaar karein). Focus screens me top
  bar har haalat me rahe.
- **Accessibility (har PR me):** axe (WCAG 2.2 A/AA) me serious/critical 0, dono theme, computer + phone, English + Hindi
  (`mock-v3/app/a11y.mjs`). Icon-only control ka `aria-label` = uska tooltip; har field ka label; meter/progress ka naam;
  scroll hone wale code, table, canvas `tabIndex=0`; tab ke andar button nahi; rang ke alawa bhi farq (tick, shabd).
  **Dikhte shabd naam me** (axe 4.14, P01 se): jis button/link par shabd dikhte hain uske `aria-label` me wahi shabd
  (us kram me) hon, kosthak `( )` ke andar ke shabd axe nahi ginta ("Revision (6)" nahi, "Revision, 6"); paas-paas ke
  span ke beech `{" "}` (axe unka text bina space jodta hai: "Search" + "Ctrl K" = "SearchCtrl K"); band (`Gate`)
  button ka kaaran label me nahi, button ke andar chhupe `.sr-only` span me, taaki dikhta naam bacha rahe. Jaanch 1440,
  390 aur 320 px par.
- **Admin:** jokhim wale kaam (refund ₹5,000+, role badalna, recruiter suspend, GPU chalu) 4-eyes; keys ki value kabhi
  screen par nahi, sirf "set hai ya nahi".

## 10. Asli code me laana (jab owner kahe "shuru karo")

1. ✅ **Brand ek jagah, sab jagah naya** (owner F2 "sab jagah", K1-1, 25 Oct 2026): exam app (`packages/web`), console
   aur Learn ek hi brand par. Rang `packages/brand/src/tokens.css` (purane naam, v4.4 ke maan; dark me `--primary`
   `#5A7DFF` gehre text ke saath, kyunki `#3B62F5` link aur safed-text button dono nahi ban sakta); mock ke naam
   (`--page`, `--ink`, `--pen` …) `packages/brand/src/learn.css` me (sirf Learn ke pages load karein); fonts
   `packages/brand/src/fonts.css` (IBM Plex Sans + Plex Sans Devanagari; Plex Serif aur Kalam `learn.css` me); logo
   `packages/brand/src/react.tsx` ka `LogoMark` (logo A) + `Wordmark`, favicons `packages/web/index.html`,
   `packages/console/index.html`, PWA icons `packages/web/public/icons/`. Contrast test
   `packages/console/src/tokens.test.ts`. Baaki: achievement card SVG aur `docs/screenshots/` purane rang me.
2. ✅ **Kit `packages/brand` me** (K1-2, 25 Oct 2026): `packages/brand/src/kit.tsx` + `packages/brand/src/kit.css`
   (export `@parikshaa/brand/kit`, `@parikshaa/brand/kit.css`; tokens.css aur learn.css ke baad load karo): `Panes`,
   `usePanes`, `PaneHead`, `useMedia`, `FocusBar`, `Seg`, `Ring`, `Meter`, `Empty`, `Skeleton`/`Skel`, `ErrorState`,
   `OfflineBanner`, `FirstTime`. Har shabd app prop se deta (bhasha andar nahi; default aria label badle ja sakte); link
   `href` + `onNavigate`, isliye router app ka. Dialog, Drawer, Tabs, Tooltip, Menu (⋯), toasts pehle se
   `packages/brand/src/ui.tsx` me. Tests (render, behaviour, axe-core) `packages/console/src/components/kit.test.tsx`.
   Mock ke baaki kit (Diya, Badge, Modal, charts …) jab koi screen maange tab.
3. 🟡 **Learner shell `packages/web` me, flag `learn_v2` ke peeche** (K1-3, 25 Oct 2026; screens abhi baaki): shell
   `packages/web/src/learn/LearnApp.tsx` (sidebar 5 group, ≤1180 px par chhota aur har link ka naam bacha, top bar me
   breadcrumb + ⋯ menu (bhasha en/hg/hi, theme) + Sahayak, Aaj par right rail, ≤860 px par neeche 5 tab + "Aur" sheet,
   `Ctrl+K` search, `Ctrl+J` Sahayak, `Ctrl+\` chhota side bar, skip link, landmarks); screens ki list `screens.ts`
   (mock registry ke 24 `nav` screens), shabd `text.ts` (en/hg/hi, Learn ke chunk me), Aaj A sample data par `Aaj.tsx`,
   CSS `learn.css` (learn.css, ui.css, kit.css isi chunk me). Flag `src/learn/flag.ts`: `?learn_v2=1` se chalu, `=0` se
   band, device par yaad; build `VITE_LEARN_V2=on` sabke liye, aur us build me `=0` ka koi asar nahi (1 Jan 2027). Sirf bina is build ke
   flag band par purani practice site (`src/PracticeRoot.tsx`). **Kadam 2 (27 Oct se):** data `src/learn/data.tsx` (practice site ka hi client + session,
   react-query hooks, kit ki haalatein `Loading`/`Failed`/`Offline`/`SignedOut`); Aaj asli data par (K2-1), jinka backend
   nahi wo chhupe (sample nahi dikhate). K2-2: sign-in/sign-up aur onboarding "bare" pages (side bar nahi, upar logo + ⋯;
   `LearnAccount.tsx`, mock ka `.auth`) aur Mera plan (`LearnPlan.tsx`, mock ka `PlanBody`), dono apne chunk aur CSS
   (`learn-account.css`, `learn-plan.css`); form fields `.ln-field`/`.ln-input` aur notice line `.ln-notice` `learn.css` me.
   Sign-in ke art me namoona card par "Namoona" likha (§9). K2-3: Revision (`LearnRevise.tsx`, mock ka `.flash`/`.grades`:
   kaagaz ka card, margin ki laal line, laal-pen ki line Kalam me, 4 grade apne rang me) aur Meri lists + Notes (`LearnMine.tsx`,
   mock ka `.lists-grid`, `.list-card`, `.note-paper`), apne chunk aur CSS (`learn-revise.css`, `learn-mine.css`); learner ka
   Markdown brand ke `Markdown` se (elements, HTML kabhi nahi), styles `.ln-md` (`learn.css`). Card jaise button (list, note,
   grade) base `button` ke hover/shadow ko apni specificity se rokte hain. K2-4: DSA sheet (`LearnSheet.tsx`, mock ka `.sheet-head`,
   `.lvl-strip`, `.acc`: modules ki tah ek poori-chaudai button `aria-expanded` ke saath, item ki haalat icon + chhupa shabd) aur lesson
   reader (`LearnLesson.tsx`, mock ka `.lesson`, `.try`, `.toc`: 76ch tak padhai, 1180 px se upar daayein module ki list, neeche quiz,
   apna note, pichhla/agla); apne chunk aur CSS (`learn-sheet.css`, `learn-lesson.css`). Sub-address `sheet/<track>`, `lessons/<slug>`
   side bar me apne screen ko chunte hain. Abhyas = problems bank (`LearnProblems.tsx`, mock ke `.tracks`/`.track` card + table; phone par
   har problem ek card) aur POTD (`LearnPotd.tsx`, mock ka `.potd-hero` + `.cal`: calendar ek `<table>` Som se, har din ka haal rang ke saath
   chhupe shabd me bhi, aaj `aria-current="date"`). K2-5: problem workspace (`LearnWorkspace.tsx`, mock ka `ProblemScreen` + `work.css`)
   pehla **focus screen**: `problems/<slug>` par side bar aur top bar nahi, kit ka `FocusBar` (wapas, title + level, pane toggles, shell ka ⋯) aur
   `Panes` (Problem | Code | Sahayak, keyboard se size, phone par tabs, pehle Code); purani site ka CodeMirror editor (lazy), line numbers Learn ki
   ink me; verdict mock ke `.verdict` jaisa (icon + shabd, test ki patti, pehla fail test laal kinare me). K2-6: Sahayak panel (`LearnSahayak.tsx` + `learn-sahayak.css`, mock ka `SahayakPanel` + `.sahayak` styles):
   upar patti (kis par: problem/lesson ka mono chip, credits, "Credits lo"), beech me baatcheet (`role="log"`, learner ka sawaal ink ka bulbula,
   Sahayak ka jawab icon + naam + keemat ke saath Markdown elements me), "Fail kyun?" ka `--ai-soft` card, maangne ke chips (har ek par keemat),
   neeche hamesha "galat ho sakta hai" ke saath sawaal ka dabba; taala (contest, Plus, band) mock ke `.ai-locked` jaisa. Shell ka pane wahi push
   pane (phone par sheet), workspace me teesra pane; dono me ek hi panel. Mock ka Build mode, typing caret aur jawab par raay nahi (backend nahi).
   K2-7: SQL wahi workspace (mock ka "SQL = DSA workspace"; `LearnSql.tsx` + `learn-sql.css`): Code pane ka naam "Query", editor "Aapki query",
   Problem tab me har table ka card (`Table2` icon, column + type mono me), example ki rows mono table me; nateeje me aapka aur sahi nateeja
   saath, kam ya zyada row `--red-soft` me aage "−"/"+" ke saath (screen reader ke liye shabd bhi; sirf rang nahi), upar "N rows kam,
   M rows zyada" ya "rows wahi, kram alag"; query ka error mono me database ke shabd. Abhyas me `sql` screen (`Database` icon). K2-8: aptitude (`LearnAptitude.tsx` + `learn-aptitude.css`, mock ka `.apt-topic`, `.qnav`/`.qn`, `.qcard`, `.sol`): hub me section ka card (Sigma `pen`, Brain `ai`, BookText `teal` icon ka dabba) aur topic ki rows (Meter + "x/y"); set me palette ke 40 px gole (sahi `--tick`, try kiya `--red`, abhi `pen` ki chhaya; shabd `aria-label` aur legend me bhi), `.qcard` jaisa card, options choice.tsx ke (`.ln-choice`, `learn.css`: akshar A–D ka dabba, radio chhupa par keyboard me, chuna = `pen`, check ke baad sirf chuna option `--tick`/`--red` + icon + chhupa shabd), samjhaav dashed upar ki line ke neeche, shortcut `--marker-soft` me; taala dashed dabba + `Lock`. Baaki screens apne K2 tukde me (tracker row 140).
4. Admin pages `packages/console` me, roles matrix `ADMIN-PANEL.md` §1 + `runtime`, `recruiters`.
5. 🟡 (shell ki baselines CI me: K1-4, 26 Oct 2026, `packages/e2e/visual/learn.visual.ts`, 1440/390 × dark/light; K2-1 se Aaj seeded din par (`packages/e2e/tests/learn-day.ts`), tareekh wala text `.ln-dated` me aur mask; har naye screen ki apni baseline uske K2 tukde me) Har screen ki **visual baseline** mock ke screenshots se milao (1440/390, dono theme); axe serious/critical 0; phone par
   touch 40 px; har mukhya screen ki 5 haalatein; bundle budget.
6. Har slice ke baad tracker (`PREP-TRACKER.md`) aur handoff update.

## 11. Naye session ke liye checklist (design wahi rahe)

- [ ] Ye file aur mock ka `tokens.css` padha.
- [ ] Logo sirf `LogoMark` se, upar wala SVG; koi doosra P ya प nahi.
- [ ] Naya rang ya font nahi; zaroorat ho to pehle token, phir use.
- [ ] Naya screen pehle mock me (registry + shots + qa), owner dekhe, phir code.
- [ ] Har text teen bhasha, dono theme, 390 aur 320 px par jaancha.
- [ ] Content ka text (`useTc`, padhne ki bhasha) aur UI ke shabd (`t`, UI bhasha) alag rakhe; code dono me same.
- [ ] `node a11y.mjs` (1440 + 390 + 320, dono theme, en + hg) me 0; `node qa.mjs` me overflow aur console error 0
  (P01 se 320 bhi; tab se har screen 320 par bhi saaf).
