# Battles: ek sawaal, do log, ek ghadi (29 Dec 2026)

Owner (29 Dec 2026): "ye game add karna hai hamare platform per hamare hisab se", phir "Mock shuru karo". Idea ek 1v1 coding game (LitCode) se; uska naam, design aur code nahi liya. Tracker plan row 199. Mock: [mock-v7](mock-v7/README.md) (`#battles`).

## Niyam
| Baat | Niyam | Kyun |
|---|---|---|
| Sawaal | Dono ko ek hi, jo dono ne pehle solve nahi kiya. Pehle sirf DSA, Easy aur Medium | Barabari |
| Ghadi | Easy 10 minute, Medium 20 minute; server ki | |
| Jeet | Jo pehle saare tests pass kare. Submit aane ka waqt gina jaata hai, judge ki line ka nahi | Chhote server par code ki speed ka naap bharose layak nahi |
| Galat submit | 30 second Submit band; Run chalta rehta hai | Yahi time ka nuksaan hai; judge par bojh bhi kam |
| Time khatam | Jiske zyada tests pass, wo jeeta; barabar ho to draw | |
| Net gaya | Ghadi chalti rehti hai; 60 second me wapas na aaye to saamne wala jeeta | |
| Rating | Battle ki apni, contest rating se alag. Sirf Quick match rated; dost aur recording wali nahi | Proctoring nahi hoti; dost aapas me rating na banayein |
| Coins | Din ki pehli 3 poori battles par barabar, jeeto ya haaro. Coins ki shart kabhi nahi | Store me coins se asli cheezein milti hain |
| Privacy | Sirf username. Khuli chat nahi, 6 tayyar vaakya, aur unhe band karne ka button | Kam umar ke learners |
| Code | Saamne wale ka code tabhi jab dono haan karein | |
| Battle ke dauran | Us sawaal par Sahayak, hints, lesson, editorial band | |
| Contest | Proctored contest chal raha ho to nayi battle shuru nahi hoti | Judge pehle contest ka |
| Koi na mile | Purani battle ki recording se race, saaf likha hua. Nakli insaan kabhi nahi | |

## Kadam
| # | Kya | Done kab |
|---|---|---|
| B0 | Mock v7: lobby, dhoondhna, dost ka link, nyota, battle, nateeja | Owner ki haan |
| B1 | Dost wali battle, link se | Do browser me poori battle; refresh aur net jaane par bhi; tests |
| B2 | Quick match, rating, leaderboard, coins | Ek learner do battles me na aaye; 100 battles ka load test |
| B3 | Recording se race, "Bug dhoondo" battle, college vs college | Har ek alag switch se |

## Code me kahan judega (B1 se)
Ghadi, attempt aur submissions ka dhaancha stage tests jaisa (`api/src/learn-stage-tests.ts`, migration 0116); judge `PracticeService.judgeOn`; Elo `prep-community.ts`; screen ka switch `core/src/learn-config.ts`. Progress har 2 second ki polling se (repo me WebSocket nahi hai). Database pooler transaction wala hai, isliye jodi banana Postgres ki row lock se. Migration number banate waqt HANDOFF.md se. Staging ka judge ek saath 2 program chalata hai: B2 sabke liye kholne se pehle load test zaroori.
