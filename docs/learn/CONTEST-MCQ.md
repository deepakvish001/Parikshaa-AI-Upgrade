# MCQs in a proctored contest (lane CB, 16 Dec 2026)

Owner ka faisla (16 Dec): contest me MCQ bhi ho, images aur code blocks ke saath, aur testing ke liye 10-20 MCQ seed.
Yeh file CONTEST.md ke saath padhein; contest ka baaki design wahi hai.

## Kya bana

- **Core** `packages/core/src/contest-mcq.ts`: draft (stem + options Markdown me, `correct` positions, marks,
  negative marks, partial credit, several right options, options shuffle), checks, har attempt ka apna order
  (`shuffledOrder`, seed = attempt + question), answer ki shape ka check, aur server par scoring (`scoreMcqs`,
  core `scoreDeterministic` se). MCQ contest ke exam me normal `mcq` question hai (`shuffleOptions` naya optional
  field), isliye har answer attempt ke ledger par `answer_submitted` hai.
- **API** `contest-mcq.ts` + `contest-mcq-routes.ts`:
  - `GET/PUT /contests/:id/mcqs`: wizard ki list (keep by id, likho, ya practice MCQ copy karo). Lobby khulne ke
    baad 409 `problems_locked`. Rated contest published practice MCQ ko mana karta hai (409 `problem_public`).
  - `GET /contests/mcq-bank`: practice MCQs jo copy ho sakte hain.
  - `GET /contests/:id/mcq-results` aur `.csv`: har entrant ke MCQ marks, best pehle.
  - `GET /attempts/me/contest/mcqs`, `PUT /attempts/me/contest/mcqs/:questionId`: candidate ki sheet aur answer.
    Start se pehle kuch nahi; marks aur sahi options sirf results publish hone ke baad.
  - Checklist ka `problems` item ab MCQs bhi ginta hai: sirf MCQ wala contest schedule ho sakta hai.
- **Web** `ContestMcqs.tsx`: workspace ke neeche "MCQs" button, sheet panes ke upar, ek sawaal ek baar, number
  palette (answered, mark for review), Previous/Next, turant save. Sirf MCQ wale contest me sheet seedha khulti hai.
- **Console** `ContestMcqStep.tsx`: wizard ke Problems step par coding problems ke neeche. Likho (live preview), picture
  upload (`POST /media`, text me `[[img:1]]`), practice se copy, upar/neeche, hatao. Lobby ke baad MCQ marks table + CSV.
- **Seed**: `content/contest-mcqs.ts` me 15 apne MCQ (4 code ke saath, 3 picture ke saath: PNG yahin draw hote hain).
  `contest-seed-cli.js ... --mcqs` unhe draft me daalta hai; `--problems` chhod sakte hain.

## Classroom me camera ke bina cheating

Har student ko sawaal aur options alag order me milte hain; answer kabhi browser me score nahi hota; marks contest ke
dauran nahi dikhte. Baaki proctoring (full screen, tab switch, copy/paste) contest ka preset hi sambhalta hai.

## Review ke baad (16 Dec)

- **Result page par MCQ**: `GET .../proctored-contests/:slug/result` ab `mcq` deta hai (`contest-mcq-result.ts`):
  publish se pehle sirf kitne answer kiye; publish ke baad marks, har sawaal, chune hue aur sahi options. Web
  `ContestMcqResult.tsx` (apna chunk) yeh card dikhata hai, aur saaf likhta hai ki MCQ marks scoreboard rank se alag
  gine jaate hain.
- **Answers ka order**: `answerSender` (ContestMcqs.tsx) har sawaal ka ek hi request ek baar bhejta hai; beech me
  aaya naya answer intezaar karta hai aur aakhir me jaata hai. Purana request der se pahunch kar naya answer nahi kaat sakta.
- **Export ZIP**: `everything` aur `data` export me ab `mcqs.csv` (sawaal + key) aur `mcq-results.csv`
  (har entrant ke answers aur marks) bhi (`withMcqTables`, contest-wiring.ts).
- **Staging admin**: `staging-admin.yml` me `mcqs` checkbox: `--mcqs` jodta hai, tab `problems` khaali chal sakta hai.

## Abhi baaki

- Board (ICPC/IOI) me MCQ marks nahi jude: MCQ marks alag table/CSV aur result card me hain. Jodna ho to board ko
  MCQ answers ka ek durable counter chahiye (har board refresh par ledger padhna mehenga hai), shayad migration 0106.
- Console se "15 sample MCQs jodo" button nahi; abhi seed CLI ya staging-admin ka `mcqs` checkbox.
