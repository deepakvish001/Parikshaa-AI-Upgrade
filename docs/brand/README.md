# Brand kit: logo, favicon, social media ke cover aur post

Sab kuch v7 logo (P jiska paanv hara tick hai), Instrument Sans aur hamari apni 3D tasveeron se bana hai. Banane wali
file: [`scripts/brand-kit.mjs`](../../scripts/brand-kit.mjs). Shabd live site ke hain.

## Kaunsi file kahan lagani hai

| Jagah | File | Dhyan |
|---|---|---|
| LinkedIn page ka logo | `linkedin/page-logo-400.png` | |
| LinkedIn page ka cover | `linkedin/page-cover-4200x700.png` | Na chale to `page-cover-1128x191.png` (purana size) |
| LinkedIn par apni (personal) profile ka banner | `linkedin/personal-banner-1584x396.png` | Baayan hissa khaali hai: wahan photo aati hai |
| Facebook page ki photo | `facebook/profile-1080.png` | |
| Facebook page ka cover | `facebook/cover-1702x630.png` | Phone dono kinare kaatta hai; shabd beech me hain |
| Instagram ki photo | `instagram/profile-1080.png` | |
| YouTube channel ki photo | `youtube/profile-800.png` | |
| YouTube ka banner | `youtube/banner-2560x1440.png` | Phone par sirf beech ka 1235 × 338 dikhta hai; naam aur line wahin hain |
| YouTube video ka watermark | `youtube/video-watermark-150.png` | |
| Website ka favicon | `favicon/` | `favicon.ico`, `favicon.svg`, iPhone ka `apple-touch-180`, Android ke `192`, `512`, `maskable` |
| Site ka link share karne par dikhne wala card | `link-card-1200x630.jpg` | Site khud lagati hai (`packages/web/public/share/parikshaa.jpg`); kahin upload nahi karna |
| Kahin bhi logo | `logo/` | `on-dark` kaale par, `on-light` safed par, `black` / `white` ek rang; SVG print aur designer ke liye |

## Post: har post paanch size me

| File | Kahan |
|---|---|
| `portrait-1080x1350.jpg` | Instagram, Facebook aur LinkedIn ki feed (sabse zyada jagah leti hai) |
| `square-1080x1080.jpg` | Chaukor post, WhatsApp |
| `story-1080x1920.jpg` | Instagram / Facebook story, Reels ya Shorts ka cover, WhatsApp status |
| `landscape-1200x627.jpg` | LinkedIn, Facebook ya X par chaudi post |
| `youtube-1280x720.jpg` | YouTube thumbnail |

## Captions

**1-intro**
> Log kya kahenge? "Selected." Unhe kehne do. Tum code karo.
> Parikshaa is open: DSA, system design, SQL, web and ML, from your first line of code to the round before the real one.
> www.parikshaa.org
> #DSA #CodingInterview #CampusPlacement

**2-zero**
> Never written code? The first problem only asks you to print a line. Each one after it adds one new idea. Pick C++, Java, Python or JavaScript and begin.
> www.parikshaa.org
> #LearnToCode #Python #Java

**3-plan**
> "What should I solve today?" Say your goal and your date, and you get a plan, day by day. Holidays or exams in between? Tell it, and the rest is laid out again.
> www.parikshaa.org
> #DSA #PlacementPreparation

**4-rounds**
> Same length, same number of problems, same clock. 62 timed rounds, written by us in the style of each company. They are not real papers, and the names belong to the companies.
> www.parikshaa.org
> #CodingInterview #MockInterview

**5-subjects**
> Aptitude often comes before the coding round, and core CS right after it. 1,158 questions on aptitude, DBMS, networks and operating systems, each with its answer explained.
> www.parikshaa.org
> #Aptitude #DBMS #CampusPlacement

**6-problems**
> 7,900+ problems in 14 stages, in the order you should learn them. Stage 0 is your first program.
> www.parikshaa.org
> #DSA #CompetitiveProgramming

**7-quiz** (agle din **8-quiz-answer**, ya dono ek hi carousel me)
> What does this print? No running it first. Answer in the comments.
> #Python #CodingQuiz

**8-quiz-answer**
> The default list is made once, when Python reads the def, so both calls share it. The usual fix: a=None, then make a new list inside the function.
> #Python #LearnPython

Ginti (7,914 problems, 62 rounds, 1,158 sawaal, 14 stage) 2 Jan 2027 ko live site se li. Baad me post karo to pehle site par dekh lo.

## Naya post ya badlav

`scripts/brand-kit.mjs` ke `POSTS` me ek entry jodo, phir:

```bash
node scripts/brand-kit.mjs posts/9-naam
```

Claude ke cloud session me aage `CHROME=/opt/pw-browsers/chromium` lagao.

- Sirf wahi likho jo site par aaj chalta hai. Site par Sahayak abhi "Coming soon" hai, isliye uska post nahi bana.
- Kisi company ya ICPC ka logo ya naam tasveer me nahi.
- Tasveerein `art/` me: `docs/learn/mock-v6/tools/art.html` se 1200 px par bani.
- Size: LinkedIn aur YouTube ke unke help page se, Facebook aur Instagram ke aam guides se (2 Jan 2027, khoj ke nateeje; LinkedIn aur YouTube ke page seedhe nahi khule).
