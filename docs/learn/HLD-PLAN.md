# HLD Problems: system design ka poora course (plan, 29 Dec 2026)

Owner (29 Dec 2026): "Parikshaa Learn me HLD (system design) ka poora course banao, LLD Problems jaisa hi: apna page `/hld`, sidebar me LLD Problems ke theek neeche. Poora end to end, parallel, jaldi." Tracker row 202. Haan pehle se mili hai; **merge aur staging owner ki alag haan se**. LLD ([PR #231](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/231)) alag rakha: HLD usi branch ke upar bana, aur 29 Dec ko #231 ke merge ke baad `main` par aaya.

**11 stage, 104 chapter, 380 sawaal, sab apne: Basic 110, Medium 170, Advanced 100.** 148 choice, 92 number, 140 coding (un me 45 simulator), Python, Java, C++ aur JavaScript me (tracker row 209). Page staff ke kholne tak band. **Status (30 Dec 2026): [#237](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/237) merge, staging par 380/380 live, page on. 31 Dec: coding sawaal staging par charon bhasha me live.**

## 1. Raasta

Basic = L0 aur L1 (easy), Medium = L2, Advanced = L3 (hard).

| Stage | Naam | Kya | Basic | Medium | Advanced | Kul |
|---|---|---|---|---|---|---|
| H0 | The right questions | Pehle paanch minute, kya karna hai, kitna achha, pehla diagram, brief ke jaal | 13 | 9 | 3 | **25** |
| H1 | Back-of-envelope numbers | QPS, storage, bandwidth, servers, memory, kharcha, poora hisaab | 18 | 16 | 6 | **40** |
| H2 | The building blocks | DNS, load balancer, CDN, API, gateway, live connections | 17 | 14 | 4 | **35** |
| H3 | Data: where it lives | Store chunna, model, index, replication, sharding, storage engine | 14 | 19 | 7 | **40** |
| H4 | Cache and speed | Cache ke tareeke, number, galtiyan, p99, cache ka code | 9 | 11 | 5 | **25** |
| H5 | Queues, streams and later | Queue ya call, backlog, delivery, batch, queue aur stream ka code | 9 | 15 | 6 | **30** |
| H6 | Staying correct | Consistency, saga, quorum, ghadi aur lock, ids, idempotency | 7 | 18 | 10 | **35** |
| H7 | Breaking and holding | Availability, timeout, retry, breaker, rate limit, failover, alerts | 8 | 15 | 7 | **30** |
| H8 | Designs that run | Simulator: design do, traffic chale, zarooratein tikein | 5 | 19 | 16 | **40** |
| H9 | Case studies | 20 system, har ek me ek faisla, ek number, ek code | 10 | 28 | 22 | **60** |
| H10 | The interview, end to end | Do poore choice round, ek simulator round, ek code round | 0 | 6 | 14 | **20** |
| | **Kul** | | **110** | **170** | **100** | **380** |

Har sawaal ki ek alag `cover` line [language-tracks.json](../content/curriculum/language-tracks.json) me hai: isi se do sawaal ek jaise nahi bante.

## 2. Jaanch kaise

AI se pass ya fail kabhi nahi (tracker ka faisla, 19 Oct 2026).

| Tarah | Kaise | Tool |
|---|---|---|
| Choice | Ek case brief (passage) par judh kar sawaal; ek hi sahi jawab, galat options asli galtiyan, har ek ki wajah | `content-mcq.mjs` |
| Number | Jawab, tolerance, unit, solver; aam galat number bhi likhe hote hain aur build dekhta hai ki wo tolerance ke bahar hain | `content-mcq.mjs` (naya) |
| Component | Class ya function, Python, Java, C++ ya JavaScript me; ghadi, network aur failure driver ke andar nakli aur tay; asli wait nahi | `content-compact.mjs` |
| Simulator | Learner ka code design lautata hai; driver `simulate` chala kar har zaroorat ka sirf `ok` / `fail` chhapta hai. Judge ka checker wahi design phir se chalata hai, isliye jo bhi design tikta hai wo paas hai aur sirf "ok" chhap dena kaam nahi aata. Budget hamesha tang: zyada server laga dena fail | `=== sim` (naya), `docs/content/tools/hld_kit.py`, `hld_checker.py` |

**Jo ye nahi dekh sakta:** learner apna design samjha sakta hai ya nahi. Wo editorial aur H10 ke round me padhaaya jaata hai, uspar number nahi milte.

## 3. Platform me kya badla

- Naya family `hld`, slug `hld-`, page `/hld`, sidebar aur phone menu me LLD ke neeche; *Staging admin* me `hld-page-on` / `hld-page-off`; *Content import* `H0` se `H10` leta hai.
- Choice aur number sawaal section `sd-hld` me; number wale sawaal pehli baar kisi family page par.
- `scripts/content-queue.mjs`: ek machine par ek hi judge queue (3 saath, paas hua yaad), aur blind solve ka `pack` / `grade`.
- `hld-` se shuru hone wale `system-design@1` ke 5 namoone pehle se hain; naye slug unse alag hain.

## 4. Kaise bana

1. Coordinator: plan, cover lines, tool, 4 namoone ([choice aur number](../content/mcq-example-hld.txt), [component](../content/compact-example-hld.txt), [simulator](../content/compact-example-hld-sim.txt)), brief [SESSION-BRIEF-HLD.md](../content/SESSION-BRIEF-HLD.md). Page alag agent.
2. Chhe lanes, alag machines, branch `claude/hld-l1` se `l6`: L1 H0+H1, L2 H2+H4, L3 H3+H5, L4 H6+H7, L5 H8+H10, L6 H9. Lane sirf apne stage ke folder me likhti hai.
3. Har sawaal naya agent sirf statement dekh kar hal karta hai.
4. Coordinator jodta hai: ek draft PR, poori jaanch, tasveerein.

**Kya nikla:** solvers 380 me se 1 me ruke (ek brief me niyam chhoota tha); unhone aur Hinglish readers ne kuch aur jagah khule niyam pakde, sab theek hue. Simulator 45: do alag agents ne unhe sirf statement se (ek ne English, ek ne Hinglish) dobara likha, nateeja wahi.

**Kamzor lagta hai:** kuch Python statements lambe hain (Hinglish me 400 se 460 shabd tak); H0 ke 3-4 aasaan choice brief ke bina bhi andaaze se ho sakte hain; do simulator (metro ka scaling rule, kitaab badalna) saare design aazma kar bhi hal ho jaate hain; simulator me har design `Fraction` ke saath aazmane par 3 second kam pad sakte hain (zyaadatar statement ya hint me likha hai).

**Poora kab:** 380 sawaal aakhri content par validator se PASS, sab blind hal hue, ginti aur level plan se mile, `content-launch-dupes` 0, `npm run check`, `build:clients`, `budget` paas, CI hara.

## 5. Baad me

- **Drag-drop design canvas** (dibbe aur teer kheench kar design banana, usi simulator par): abhi nahi. Simulator code se chalta hai, canvas baad me uske upar aa sakta hai.
- AI ke saath design interview, sirf salah.

## 6. Staging par live karna (sirf owner ki haan ke baad; 30 Dec 2026 ko ho gaya)

1. HLD ki PR ka CI hara aur merge; *Deploy API (VM)* aur *Deploy pages (Vercel)* hare.
2. *Content import (VM)*, `main` se: `stages` `H0`, `publish` off, `gates` `produce`, `concurrency` `settings`, `reproject` `import`, `visuals` `none`. Sab PASS ho to wahi `publish` on.
3. Phir `H1 H2 H3 H4 H5`, phir `H6 H7 H8 H9 H10`, ek khatam hone par hi agla.
4. *Staging admin* → `hld-page-on` (dry run, phir asli). Band: `hld-page-off`.
5. Dekhna: light, dark, phone; har stage ki ginti; ek-ek submit choice, number, code aur simulator me; doosre pages par koi `hld-` sawaal na ho.

**Char bhasha wala dobara import (tracker row 209; 31 Dec 2026 ko ho gaya, 0 fail):** coding sawaal ab `version: 2` hain. Uski PR merge aur *Deploy API (VM)* hare hone par step 2 wahi, `stages` `H2 H3 H4 H5`, phir `H6 H7`, phir `H8 H9 H10`. Page pehle se khula hai, `hld-page-on` dobara nahi. Phir har bhasha me ek-ek submit.

**Ek coding sawaal ko aage badalna:** charon program `content/launch/H*/<chapter>/problems/<slug>/` me hain (`starters/`, `solutions/`). Teen nayi bhashaon ke mool source session ki machine par hi the, isliye sudhaar seedha inhi files me karo, `version` badhao, aur `node scripts/content-queue.mjs check <folder>` chalao; simulator ho to `node scripts/content-langs.mjs agree <slug>` bhi.
