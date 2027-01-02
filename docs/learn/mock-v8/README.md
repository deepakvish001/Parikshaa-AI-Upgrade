# Mock v8: home, sign in, sign up (launch ke hisaab se)

Status: **owner ne haan kahi, product me lag gaya** (2 Jan 2027, "Site me laga do"). Tracker row 232. Ab sach product ka code hai
(`packages/api/src/public-home.ts`, `packages/web/src/learn/LearnAccount.tsx`); yeh folder sirf yaad ke liye hai.

Product me mock se alag: chhatha course sirf Pandas; battles ki heading "Two people. One clock."; SQL ka raasta topic ki jagah module
dikhata hai; phone par sign in / sign up ke bindu bina shabdon ke; password bhoolne ka page jaisa tha waisa hi.

Owner: "home page ko launch ke feature ke hisab se change karo, content and all; uska home ka login signup ka mock do;
animation rehne dena, baki sab".

Link (sirf owner): <https://claude.ai/artifact/FEgqkjFwXjuiNfaqaVLFec>

Chalana: `cd docs/learn/mock-v8 && python3 -m http.server 8128`, phir `http://localhost:8128/`. Jaanch:
`node docs/learn/mock-v8/tools/test.cjs` (24; cloud session me aage `CHROME=/opt/pw-browsers/chromium`). Product ki CSS, icons, font aur animation dobara lana: `npm run build`,
phir `node docs/learn/mock-v8/tools/build.mjs`.

## Kya badla

| Hissa | Pehle | Mock |
|---|---|---|
| Hero | Bindu, "First line to final round.", DSA aur ICPC ki baat | Bindu wahi. Naye shabd (owner, 2 Jan: "animation rakho ... hero section and footer ka content change karke do"): "Log kya kahenge? “Selected.”" (owner ne 30 se zyada lines me se chuni), neeche launch ke saare hisse English me, aur bindu ke neeche Code it / Design it / Win it / See it Accepted |
| Footer | Bindu, "The offer. The World Finals. Go get both.", teen list | Bindu wahi. "Unhe kehne do. Tum code karo.", chaar list me sab khule page, ginti ke saath |
| Ginti | Problems, rounds, aptitude sawaal, stages | Problems, rounds, labs, projects |
| Sawaal ki kism | Sirf DSA; ML, Web, FDE, LLD, HLD sirf footer ke link | **Naya:** saat tab, har ek ka raasta, ginti aur teen asli sawaal. 14 stage wali seedhi isi me |
| Courses | C++, Java, Python, JS, DSA, CP | Python, Java, C++, JS, C, NumPy aur pandas |
| Plan | Do hisse | Ek hissa (khisakta plan) |
| Company rounds | Naam | Naam aur har round ke minute |
| Projects, Labs, Work with AI, Battles | Nahi | **Naye chaar hisse**; lab ka cell aur AI ki galat line page par hi dabti hai |
| Sahayak | Bada hissa, "Coming soon" | Hataya; FAQ me ek jawab |
| Menu | DSA Problems, Courses, Study Plans, Contests | Problems, Courses, Projects, Mock Interview (abhi koi contest tay nahi) |
| Sign in | Bindu ke neeche shape ka naam | Wahan aaj ka sawaal (Problem of the day) |
| Sign up | Wahi | Wahan teen cheezein jo account se khulti hain |
| Email ki pushti, password bhoolna | Form ke upar sandesh | Apna page: kahan dekhna hai, dobara bhejna |

## Sach kahan se

- Ginti aur naam: live site ka har page khol kar, 2 Jan 2027 (`live-data.js`). Page "Coming soon" bole to wo yahan nahi:
  Sahayak, Jobs, Daily 10, Community. Companies aur Interview experiences khaali hain, isliye link bhi nahi.
- Lab ka nateeja asli pandas se (`content/labs/mandi-prices`). AI wale code ka jawab page par chal kar nikalta hai.
- Battle namoona hai, page par likha hai. Seat Hold ke checks ke naam `content/projects/seat-hold` se.

## Product me lagate waqt

- Ginti `PublicHome` (`api/src/learn-public-home.ts`) se aaye, likhi hui nahi; jo screen band ho uska hissa na dikhe.
- Naye hisse: tracks, projects, labs, ai, battles (`public-home.ts`, `learn-public-defaults.ts`, core `PublicSectionId`).
- "Plan it" mock me sign up par jaata hai; product me `/plan/ask` par hi jaaye, jaise aaj.
- Home page 200 KB se kam rahe (test hai); dots.js me koi badlav nahi.
