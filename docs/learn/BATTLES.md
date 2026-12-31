# Battles: ek sawaal, do log, ek ghadi (29 Dec 2026)

Owner (29 Dec 2026): "ye game add karna hai hamare platform per hamare hisab se", "Mock shuru karo", phir "complete game end to end build karke live kar do bs jab game start ho to topic level time pucho phir game create karo". Idea ek 1v1 coding game (LitCode) se; uska naam, design aur code nahi liya. Tracker rows 200 aur 201. Mock: [mock-v7](mock-v7/README.md) (`#battles`); jahan mock aur ye file alag hon, ye file sahi hai.

## Kaise khelte hain
**Start a battle** chaar sawaal poochta hai: **topic → level → time → kiske saath**. Battle uske baad banti hai.

| Kiske saath | Kab | Rating |
|---|---|---|
| **Find a player** (multiplayer) | Koi online hai: rating ke paas wala learner milta hai (100 ke andar, har 5 second me 50 aur; 30 second baad koi bhi) | Haan |
| **Challenge a friend** (multiplayer) | Link bhejo; wo khole aur "Accept" dabaye to dono ki battle saath shuru. Link 24 ghante, ek hi insaan ke liye | Nahi |
| **Play the computer** (single player) | Koi na ho. Relaxed, Steady ya Fast raftaar; naam hamesha "Computer", nakli insaan kabhi nahi. Code nahi likhta, tay raftaar se tests paas karta hai | Nahi, jeet-haar ki ginti me bhi nahi |

"Find a player" par 15 second me koi na mile to usi page par computer aur dost ka raasta saamne aata hai, usi topic, level aur time ke saath.

## Niyam
| Baat | Niyam | Kyun |
|---|---|---|
| Sawaal | Dono ko ek hi, jo dono ne kabhi khola ya bheja nahi. Site ke published DSA code sawaal (SQL, Web, reserved aur chalte contest ke nahi) jo C++, Java aur Python teeno me hal ho sakein; ek hi bhasha ke course ke sawaal nahi | Barabari |
| Level aur time | Easy, Medium, Hard; 10, 20, 30 ya 45 minute (level ka aam time 10, 20, 45). Ghadi server ki | |
| Jeet | Jo pehle saare tests pass kare. Submit aane ka waqt gina jaata hai, judge ki line ka nahi | Chhote server par code ki speed ka naap bharose layak nahi |
| Galat submit | 30 second Submit band; Run chalta rehta hai | Yahi time ka nuksaan hai; judge par bojh bhi kam |
| Time khatam | Jiske zyada tests pass, wo jeeta; barabar ho to draw | |
| Net gaya | Ghadi chalti rehti hai; 90 second me wapas na aaye to saamne wala jeeta | Peeche ke tab me browser minute me ek hi baar poochne deta hai |
| Rating | Battle ki apni (1200 se, Elo K 32), contest rating se alag. Sirf "Find a player" wali | Proctoring nahi hoti; dost aapas me rating na banayein |
| Coins | Battle ke alag coins nahi. Battle me hal kiya sawaal aam practice jaisa hal gina jaata hai: wahi coins, streak, revision | Do log milkar coins na chhaap sakein |
| Privacy | Public profile ho to username, warna "Player 48211". Anjaan se khuli chat nahi: 6 tayyar vaakya, aur unhe chhupane ka button. Dosto se baat neeche "Dost" me | Kam umar ke learners |
| Code | Saamne wale ka code tabhi jab dono haan karein | |
| Battle ke dauran | Us sawaal par Sahayak, hints, editorial band, uske apne practice page par bhi | |
| Contest | Proctored contest chal raha ho to nayi battle shuru nahi hoti | Judge pehle contest ka |

## Dost
Owner (29 Dec 2026): "jo log game join kiye unki ek alag leaderboard and aapke friends ki list aap unse request bhej kar connect and bat kar sakte ho ... msg on the time of game and other time as well ... friend ko request karke invite karo unko notified ho jayega".

| Baat | Niyam | Kyun |
|---|---|---|
| Leaderboard | Jisne kisi learner ke saath ek battle poori ki, wo ispar: battle rating se, phir jeet se. "Everyone" aur "My friends". Computer wali battle nahi ginti. Naam wahi jo saamne wala dekhta hai | Contest wale leaderboard se alag; asli naam kahin nahi |
| Dost banana | Leaderboard ya nateeje se "Add friend", ya apna friend link bhejo (dost kahin bhi ho). Saamne wala haan kare tabhi. 200 dost, ek saath 30 bheji hui requests | |
| Baat | Sirf dosto me, sirf likh kar (500 akshar), dono ne "18 or older" kaha ho. 90 din baad mit jaati hai | DPDP: 18 se kam wale dost bana aur khel sakte hain, likh nahi sakte |
| Battle me baat | Sirf usse jiske saath khel rahe ho. Baaki dosto ke message battle ke baad khulte hain. Timed test me aur contest chalte waqt baat band | Koi jawab na bheje |
| Nyota | "Challenge" → topic, level, time → dost ko har Learn page par turant card dikhta hai (Play / Not now), aur browser notification jaati hai agar usne allow ki ho | |
| Block aur report | Block: dosti khatam, wo na likh sakta na bula sakta, use bataya nahi jaata. Report: moderator sirf wahi ek message padhta hai aur likhna band kar sakta hai | |

## Kadam
| # | Kya | Haal |
|---|---|---|
| B0 | Mock v7 | ✅ 29 Dec 2026 |
| B1 | Dost wali battle, link se | ✅ 29 Dec 2026 |
| B2 | Find a player, rating, computer, chaar sawaal, meri battles, nateeja, rematch | ✅ 29 Dec 2026. Load (apni machine par, judge nakli): 200 learners ek saath "Find a player": 100 poori jodiyan, 2 second me, start p95 1.1 s, polling p95 37 ms. **Asli judge par load:** 30 Dec 2026, neeche. |
| B4 | Leaderboard, dost, baatcheet, nyota | ✅ 29 Dec 2026 |
| B3 | Asli purani battle ki recording se race, "Bug dhoondo" battle, college vs college | ⬜ Har ek alag switch se |

## Load, asli judge par (staging, 30 Dec 2026)
2 CPU wali VM, Vercel ke raaste, hamare sahi hal (C++, Python, Java; har ek 20 se 31 tests). "Ek saath": sabne ek hi pal me Submit kiya.

Pehle: har test ka apna sandbox. Baad me: ek submit ka ek hi sandbox (tracker row 203, [#250](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/250)).

| Learners ek saath | Pehle: aam jawab / sabse der | Pehle: "judge busy" | Baad me: aam jawab / sabse der | Baad me: "judge busy" |
|---|---|---|---|---|
| 4 | 13.5 s / 18.9 s | 0 | 5.9 s / 7.5 s | 0 |
| 10 | 31 s / 61 s | 0 | 8.2 s / 15.5 s | 0 |
| 20 | 47 s / 84 s | 4 | 17 s / 36.5 s | 0 |
| 40 | nahi chalaya | | 35 s / 58 s | 9 submit, aur baad ke 40 Run me 7 |

- **Judge hi had hai, ab teen guna door:** ek saath aaye 20 poore submit 36.5 s me, yaani lagbhag 33 ek minute me (pehle 10–11). 45 second se zyada line me ruka program lauta diya jaata hai (`waitMs`, `judge-queue.ts`): 20 ek saath theek, 40 me se 9 laute.
- Baad ke daur me 116 sahi hal bheje, saare pass hue.
- **Baaki sab theek:** 40 learners par bhi player milna p95 1.2 s, battle ki polling p95 619 ms, lobby p95 575 ms, bina error.
- Haarna-jeetna der se nahi badalta: submit ka waqt server tak pahunchne ka gina jaata hai, aur jo judge ne lauta diya wo koshish nahi ginta.
- Galat jawab pehle hi galat test par rukta hai, isliye wo sasta hai; ye naap sabse mehnge (sahi) submit ka hai.
- Aage, zarurat ho to: zyada CPU. Custom checker wale sawaal (267) abhi bhi har test ke alag sandbox me.

## Code me kahan
- Niyam: `core/src/learn-battles.ts`. Tables: migration 0170 (`prep_battles`, `prep_battle_players`, `prep_battle_submissions`), `store/src/learn-battles-store.ts`.
- API: `api/src/learn-battles.ts`, `learn-battles-routes.ts` (`/practice/:site/battles…`). Jodi banana ek advisory lock ke andar (`pg_advisory_xact_lock`), kyunki pooler transaction wala hai; ek learner ek hi khuli battle me (unique index).
- Web: `web/src/learn/battles/`; sawaal wahi workspace me khulta hai (`test-work.ts`). Haal har 2 second ki polling se (repo me WebSocket nahi hai).
- Dost: `core/src/learn-friends.ts`, `store/src/learn-friends-store.ts` (migration 0171), `api/src/learn-friends.ts`, `learn-friends-routes.ts`; web `battles/BattleFriends.tsx`, `Talk.tsx`, `Bell.tsx` (har page par nyota); console Moderation "Friends' messages". Baat ka alag switch: feature `battleChat`.
- Switch: Learn settings me screen `battles`, shuru me band. Kholna: console, ya Staging admin workflow ka `battles-on` (undo `battles-off`), yaani `learn-battles-cli.ts`.
- Tests: `learn-battles.test.ts` (core, api), `battles.test.tsx` (web), `e2e/tests/learn-battles.spec.ts` (do browser, poori battle). Dost ke: `learn-friends.test.ts` (api), `friends.test.tsx` (web), `FriendReports.test.tsx` (console), `learn-battle-friends.spec.ts` (e2e).
- Staging ka judge ek saath 2 program chalata hai: ek hi pal me 20 submit tak theek ("Load, asli judge par"). Bade launch me usse zyada ki ummeed ho to zyada CPU.
