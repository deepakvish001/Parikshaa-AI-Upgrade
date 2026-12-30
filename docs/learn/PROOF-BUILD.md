# Saaf naam, public profile, "Verified", Pramaan Score, contest suraksha: build ka record (29 Dec 2026)

Coordinator: `session_01MiRzQ5zSSZKV3vcwcPxfqo`, branch `deepakvish001/wonderful-einstein-ng2hnh`. Tracker rows 186–190.

**Owner (29 Dec 2026):** paanch kaam ek saath, kai parallel sessions me, aur **staging par** live: (1) saare sawaalon ke naam aur statement aasaan aur
topic wale, (2) public profile aur share card, (3) "Verified" sawaal, phir Pramaan Score aur history, (4) contest ki nayi suraksha. Lesson, editorial aur
quiz owner khud banayenge: unhe mat likho. **Production nahi.**

## Sabke niyam

1. Branch sirf apni. `main` par push nahi, force-push nahi, PR nahi, deploy nahi, workflow nahi chalana: jodna aur live karna coordinator ka kaam hai.
   Scheduled task ya naya session mat banao.
2. Har slice ke baad commit aur push. Khatam hone par coordinator ko `send_message`: branch, commit, kya bana, kya jaancha, kya baaki. Beech me sirf tab likho jab
   doosre lane ka kuch chahiye.
3. Test hatana, skip karna ya dheela karna mana. Push se pehle apne badle packages ke tests, typecheck; web badla ho to `npm run build:clients && npm run budget`.
   Web ki entry file me sirf 0.3 KB jagah hai: naya code lazy chunk me.
4. `docs/openapi.json`, `docs/PREP-TRACKER.md`, `docs/LEARN-HANDOFF.md`, `docs/HANDOFF.md` coordinator hi badlega (takraav se bachne ko). Apna haal apne message me do.
5. **Repo public hai.** Kisi suraksha ko kaise chakma dein, ye code comment, test ke naam, commit ya doc me mat likho. Password ya key kahin nahi.
6. UI English, `docs/learn/DESIGN-SYSTEM.md` ke hisaab se; light, dark, phone 320 px. Contest ka roop jaisa hai waisa hi. Doosri site ka design, logo ya vaakya nahi.
7. Sab kuch Learn settings ke switch ke peeche, default **off**; staging par coordinator on karega. `scripts` ke Staging admin me on/off command apna lane jode.

## Lanes

| Lane | Kaam | Branch | Migration |
|---|---|---|---|
| P1 | Public profile `/u/<username>` aur share card | `claude/proof-profile` | 0125 |
| P2 | "Verified" sawaal, re-check, Pramaan Score, history | `claude/proof-verified` | 0126 |
| P3 | Contest ki nayi suraksha | `claude/proof-contest` | 0127 |
| P4 | "Sirf shabd badle" wala tez import | `claude/proof-words-import` | 0128 (chahiye to) |
| N01… | Naam aur statement ([SESSION-BRIEF-WORDS.md](../content/SESSION-BRIEF-WORDS.md)) | `claude/words-<lane>` | nahi |

## P1. Public profile

- **Pata:** `https://<site>/u/<username>` (staging: `staging.parikshaa.org/u/<username>`). Aaj wala `/practice/<site>/u/<username>` wahin bhej de.
- **Ek username, poore platform par ek hi insaan** (aaj sirf org ke andar unique). Chhota-bada akshar ek hi. Reserved shabd (admin, api, practice, parikshaa, brand aur raaste) mana.
  Badla ya chhoda hua username **kisi aur ko kabhi nahi**; purana pata naye par bheje; badlna 30 din me ek baar. Takraav wale purane rows ka saaf niyam migration me.
- **Default private.** Learner public kare, aur har hisse ko alag chhupa sake. Email, phone, college ID kabhi nahi. 18 se kam: public nahi khulta.
- **Page server par bana HTML** (bahar ke pages jaisa, `api/src/public-*.ts`): tez, link ka preview (OG tasveer), private par 404, search engine sirf learner ki haan par.
- **Kya dikhe:** naam, username, bio, college, links; ek saal ka activity calendar, streak; DSA/Web/ML/SQL ke solve level ke saath; topic-wise taakat; contest rating graph aur contests; badges;
  aur sabse upar **saboot**: kitne solve "Verified", Pramaan Score aur uska graph (P2 ke `proofOf(learner)` se; na ho to wo hissa chhupa).
- **Share card:** 1200×630 aur 1080×1920 tasveer, QR, copy link, WhatsApp aur LinkedIn par share.
- **Doosre platform:** sirf wahi jinka khula official API hai aur jo iski ijaazat dete hain (Codeforces: niyam pehle padho). Account learner ka hai ye saabit ho (apne wahan diya code), tabhi number.
  Baaki sab sirf link, "Not verified" likh kar. Koi scraping nahi. Bahar ke number hamare number me kabhi nahi judte.

## P2. "Verified" aur Pramaan Score

- **Verified:** practice me Submit pass hone ke baad learner ke **apne code** par 2–3 chhote sawaal. Jawab judge **khud code chala kar** nikaalta hai, AI nahi: (a) is input par tumhara code kya dega,
  (b) is line ko aise badlein to kaunsa input galat hoga, (c) is loop ke baad is variable ki value. Bhashaein: pehle Python, C++, Java, JavaScript; jahan na bane (SQL, web) wahan aisa hi, us problem ke hisaab se, ya saaf "abhi nahi".
  Samay seemit, sawaal har baar alag (jis sawaal ka jawab us problem par pehle bataya ja chuka, wo dobara nahi aata; code me aur sawaal bache hi na hon to hi, taaki Verified ruke nahi), ek hi jawab baar-baar nahi try hota. Paas: "Verified"; warna "Solved" hi rahe, 24 ghante baad dobara. Solve kabhi nahi chhinta.
- **Practice me AI allowed hai** (owner ka purana faisla); farak sirf Verified dikhata hai. "Kyun" wale AI sawaal ka hook, band, key ke bina.
- **Re-check:** 7–30 din baad ek chhota sawaal purane Verified solve se; fail to wo solve phir "Solved", score thoda gire, dobara mauka.
- **Pramaan Score: 300 se 900.** Shuru 300. Practice ke Verified se zyada se zyada 600 tak; uske upar sirf proctored contest aur test se. Level, naye topic aur taazgi ka wazan; ek hi topic ke aasaan sawaal ratne se nahi badhta.
  Formula ek jagah (`packages/core`), saaf, tests ke saath, learner ko "kaise bana" page par dikhe.
- **Girna:** sirf re-check fail, ya **insaan ka** pakka kiya integrity case. Paste, tez solve, milta code: sirf dobara jaanch ka ishaara, kabhi seedhi saza nahi, aur learner ko "cheating" nahi kaha jaata.
- **History:** har badlaav ki row (tareekh, kitna, pehle/baad, wajah, kis cheez se), sirf judti hai, badalti nahi. Learner poori dekhe, appeal kare; staff insaan jawab de.
- Company ko tabhi dikhe jab learner haan kare. Kahin "100% genuine" nahi likhna: "checked, with evidence".
- `proofOf(learner)` (P1 aur P3 ke liye) pehle push karo, chaahe andar khaali ho; phir coordinator ko batao.

## P3. Contest

Contest ka engine, screens aur roop waise hi ([CONTEST.md](CONTEST.md)). Judega: (a) har candidate ke liye problems aur samples ka alag kram, aur jahan generator hai wahan alag chhupe numbers
(sab ke liye utna hi mushkil; board aur judge ka faisla barabar); (b) halka watermark (naam ka chhota code) jo photo me bhi padha jaaye, aur staff ka page jo code se candidate bataye; padhne aur accessibility par asar nahi;
(c) contest ke ant me apne accepted code par 2 sawaal (P2 ka engine), nateeja sirf reviewer ke liye saboot; (d) reviewer ke page par ye sab ek jagah. Purane contest par asar nahi. Sab wizard me toggle.

## P4. Tez import

Kisi live sawaal ke naye version me sirf shabd badle hon (title, statement/stem, input/output ka text, hints, explanation, editorial, `translations`, `seo`, `revision_card`) to runner na chale:
pichhle live version ke `built` (tests, samples ke expected, stored tests ka pointer, visuals) wahi rahein, aur baaki har gate (schema, rules, bhasha, maths, duplicate) chale. Kaise pata: shabd nikaal kar bacha hissa (tests,
solutions, limits, checker, generators, starters, seed) hash me bilkul barabar ho; zara sa bhi farak ho to poora purana raasta. 8,668 sawaal, chhoti machine: naap kar dikhao ki 300 item ka stage kitne minute leta hai.

## Sessions

| Lane | Session |
|---|---|
| P1 | `session_01MiRzQ6yfbG4TM9nwF25NoY` |
| P2 | `session_01MiRzQ5vLeRRg7R5B8EaZnB` |
| P3 | `session_01MiRzQ5xBmFnhmzd77SaZCu` |
| P4 | `session_01MiRzQ7uJgNhQfNvqHw2ij4` |

Naam wali lanes (`session_01MiRzQ` + neeche ka hissa; branch `claude/words-nXX`): N01 `8sVKyqGvWMLisXdgL` · N02 `7iZXhyZ129Lr32cAt` · N03 `94gWyc1P1ZDsUZkPg` · N04 `67bJriUpwmZhFLjXM` · N05 `6LLHCGhCro3bxTHKF` · N06 `87LEWkDZpudUXw7i8` · N07 `8Ga7CmEoAv5mChdWv` · N08 `87PTKAkB8JtBy4H3p` · N09 `7nUBHzcMvc7rVmqS7` · N10 `63CtjfwpaosFLk4PE` · N11 `8et3jbaAzBG812SpS` · N12 `7UPEWEukW72ZCHQ8B` · N13 `7HmWv54RemHVnMyu9` · N14 `8XFQxSfPucFawhsiZ` · N15 `8n3eKR3EiDvwhv8uN` · N16 `8CKckT6SgQZti5af6` · N17 `5NKJGbztK8u961UTy` · N18 `5ZT2dwpAVQaQnDQrY` · N19 `56KP2nKp2dtwqhheu` · N20 `51RSmR2SS1gxg16Qh` · N21 `7kfX3nG5DWGcrs4Ve` · N22 `94gHBEnhKRX41HMGk` · N23 `6VQy8X61Z4V9Hfio6` · N24 `73MbgiHrqwMkrsq8A` · N25 `81fB3PFaE3j6CT6zn` · N26 `73ehR7X3NB1Bd6KbJ` · N27 `8DqA12FEWfPr6fEfY` · N28 `6gFajTbKUuTL7nVNg` · N29 `56GfSj4yNYnQsV64Q` · N30 `6FqAGWtfsvD7ov19c` · N31 `9898CYZ2FS2VTnpvx` · N32 `5A66Pd9mhBdAkXQ9J` · N33 `8XnAPgQzSbf39DMow` · N34 `7ktvFr7pv8C8pXxC5` · N35 `7Jc87rFAh9s9PneEZ` · N36 `74b1hzcq6Pj6SajoS` · N37 `5GTLUadZAq2cFkUni` · N38 `5DwGfsxSE62EeNHWp` · N39 `6Dj9NgVub7n7gw4qA` · N40 `58hGMxiGGnzBa9hLG`.

Ek saath itne hi session chalte hain: N25 se N40 ban chuke hain par ruke hue; jaise koi khatam ho, us session ko ek message bhejne se shuru hota hai.
