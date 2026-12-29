# Hire design mock v1: job post se offer tak (29 Dec 2026)

Status: **owner ne final kiya (29 Dec 2026).** Screens isi se banengi (tracker 118, 119); naye faisle HIRE-V2 §10 M1–M6.

Roop v7 ka hi hai: rang, dabba, button, table aur logo seedhe `docs/learn/mock-v7/` se aate hain (`style.css`, `logos.js`); yahan sirf Hire ka apna hissa.

- Chalana: `cd docs && python3 -m http.server 8127`, phir `http://localhost:8127/hire/mock-v1/index.html`.
- Jaanch (kareeb 20 second, teeno ek saath): `HISSA=roop1`, `HISSA=roop2`, `HISSA=safar` ke saath `node docs/hire/mock-v1/tools/test.mjs`. Har page 360, 820 aur 1440 px par (error, side scroll, khaali icon, axe), phir apply se offer tak poora safar dono taraf se.
- Naya icon likha ho to: `node docs/hire/mock-v1/tools/build-icons.mjs`. Bahar dikhane ke liye ek folder: `tools/pack.sh <folder>`.

## Kahani ek hi hai
Candidate jo kare wo company ko dikhta hai, aur ulta. Dev Sharma apply kare → company resume padh kar aage badhaye → Dev ko private link → test → AI interview → live interview → final check → offer. "Start the story again" (pehle page ke neeche) se shuru se.

## Screens
| Kaun | Kya |
|---|---|
| Sab | `#start`: poora safar, har screen ka link |
| Candidate | `jobs`, `j-be` (job page), `co-tarang` (company page), `apply-fe`, `apps`, `app-be` (track), `offer-be`, `me` |
| Test | `check` (secure app, camera, screen, phone QR, photo + ID, niyam), `oa` (4 sawaal; JavaScript sach me chalta hai), `eye` (phone), `done` |
| Interview | `ai-room`, `live-team` / `live-you`, `final-team` / `final-you` |
| Company | `c-home`, `c-jobs`, `c-new`, `c-job-be` (applicants), `c-cand-dev` (8 tab), `c-cmp`, `c-tests`, `c-test-be`, `c-ai`, `c-live`, `c-bank`, `c-wall` (test live dekhna), `c-cases`, `c-case-p3`, `c-reports`, `c-team`, `c-settings` |
| Super admin | `a-home`, `a-cos`, `a-co-saaras`, `a-new`, `a-live`, `a-cases`, `a-jobs` (shikayat), `a-people`, `a-lib`, `a-cost`, `a-feat`, `a-log` |

## Mock me jo faisle dikhte hain
| Baat | Mock me |
|---|---|
| Ek hi login, Learn aur Jobs | Candidate ke menu me dono; Learn ka record company ko tabhi jab candidate switch kare |
| AI ka niyam | Har round aur har sawaal par likha: off, limited, allowed. Job page par pehle se |
| Chhupa overlay | `check` ka pehla kadam: secure app dhoondhta hai, band karne tak test nahi khulta. Test ke beech mile to test rukta hai |
| Koi apne aap reject nahi | Nishaan dekhe bina aage badhane par likhit wajah; "genuine / not genuine" se bhi koi reject nahi hota |
| Akela "AI-likeness" score nahi | Nishaan, uska samay, teen camera, aur kitna pakka hai |
| AI interviewer | Awaaz, nakli chehra nahi; score tab tak draft jab tak insaan haan na kare |
| Final check | ID, test aur abhi ki photo saath-saath; apne hi code par sawaal |
| Super admin | Har company ki ginti dikhe, candidate ke chehre aur score nahi; candidate dhoondhne par wajah likhni padti hai |
| Doosri companies se tulna | Tabhi jab 20 company wahi sawaal use kar chuki hon |

## Jo sirf dikhawa hai
Camera, mic, phone, secure app, video, mail aur AI ke jawab namoona hain; camera ki tasveerein SVG hain, kisi insaan ki photo nahi. Company, log, ginti aur daam banaye hue. "Our own attack test" ke nateeje bhi namoona hain: asli jaanch secure app banne par hogi. Bootcamps nahi (Learn ke courses usi ka kaam kar sakte hain).
