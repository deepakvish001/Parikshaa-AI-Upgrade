# LLD Problems: low-level design ka poora course (plan, 29 Dec 2026)

Owner (29 Dec 2026), ek doosri site ke "Low-Level Design Practice" page ke screenshot ke saath: "complete end to end ye problems FDE ke niche tab me add karo, plan me batao ki basic se advance level me kitne questions banenge". Tracker row 199. **Status: owner ki haan 29 Dec 2026 ("complete bana parallel banao"); page, tool aur 320 sawaal [#231](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/231) me. Staging par import owner ki alag haan ke baad.**

**11 stage, 60 chapter, 320 sawaal, sab apne: Basic 93, Medium 146, Advanced 81.** Learn me paanchva page **LLD Problems** (`/lld`), sidebar me **FDE Problems ke theek neeche**, design DSA, ML, Web aur FDE wala hi.

## 1. Screenshot me kya hai, hum kya banayenge

| Unka hissa | Unke sawaal | Easy | Medium | Hard | Hamara stage | Hamare sawaal |
|---|---|---|---|---|---|---|
| OOP Fundamentals | 16 | 9 | 7 | 0 | D0 | 40 |
| Class Relationships | 9 | 4 | 3 | 2 | D1 | 24 |
| Design Principles | 13 | 7 | 6 | 0 | D2 | 30 |
| SOLID Principles | 10 | 4 | 5 | 1 | D3 | 25 |
| Creational Patterns | 12 | 5 | 5 | 2 | D4 | 25 |
| Structural Patterns | 19 | 2 | 13 | 4 | D5 | 35 |
| Behavioral Patterns | 28 | 8 | 14 | 6 | D6 | 48 |
| **Kul** | **107** | **39** | **53** | **15** | D0–D6 | **227** |
| Screenshot me nahi | – | – | – | – | D7–D10 | 93 |

Unke saaton hisson ka har vishay aur har pattern hamare yahan hoga. Unke sawaal, kahaniyan, code ya tests copy nahi honge: ginti aur vishay hi screenshot se liye. Vending machine, parking, chess jaise vishay sabke hain; kahani, contract aur tests hamare.

## 2. Raasta

Basic = L0 aur L1 (easy), Medium = L2, Advanced = L3 aur L4 (hard).

| Stage | Naam | Chapter (sawaal) | Basic | Medium | Advanced | Kul |
|---|---|---|---|---|---|---|
| D0 | OOP foundations | Classes and objects (6) · State and enums (6) · Encapsulation (6) · Abstraction (5) · Interfaces (6) · Inheritance (5) · Polymorphism (6) | 24 | 14 | 2 | **40** |
| D1 | How classes relate | Association (6) · Aggregation (6) · Composition (6) · Dependency (6) | 10 | 10 | 4 | **24** |
| D2 | Clean design: refactor it | Do not repeat yourself (DRY) (5) · Keep it simple (KISS) (5) · Only what is needed (YAGNI) (5) · Law of Demeter (5) · Separation of concerns (5) · Coupling and cohesion (5) | 14 | 13 | 3 | **30** |
| D3 | SOLID | Single responsibility (5) · Open/closed (5) · Liskov substitution (5) · Interface segregation (5) · Dependency inversion (5) | 9 | 12 | 4 | **25** |
| D4 | Creational patterns | Singleton (5) · Builder (5) · Factory method (5) · Abstract factory (5) · Prototype (5) | 8 | 12 | 5 | **25** |
| D5 | Structural patterns | Adapter (5) · Decorator (5) · Facade (5) · Composite (5) · Proxy (5) · Bridge (5) · Flyweight (5) | 8 | 19 | 8 | **35** |
| D6 | Behavioural patterns | Strategy (5) · Observer (5) · State (5) · Command (5) · Template method (4) · Iterator (4) · Chain of responsibility (4) · Mediator (4) · Memento (4) · Visitor (4) · Interpreter (4) | 14 | 23 | 11 | **48** |
| D7 | Patterns in today's code | Dependency injection (5) · Repository and unit of work (5) · Rules as objects (specification) (5) · Event bus and plug-ins (5) | 2 | 11 | 7 | **20** |
| D8 | Thread-safe design | Safe shared state (5) · Queues and pools (5) · Two people, one seat (5) | 0 | 8 | 7 | **15** |
| D9 | Machine coding: whole small systems | Machines and lifts (6) · Booking and seats (6) · Money and splitting (6) · Boards and games (6) · Stores and limits (6) | 0 | 14 | 16 | **30** |
| D10 | The interview, end to end | Requirements and class diagrams (10) · The requirement changed (8) · 90-minute rounds (10) | 4 | 10 | 14 | **28** |
| | **Kul** | 60 chapter | **93** | **146** | **81** | **320** |

- **Basic wala** D0 se D3 karega: class, relation, saaf code, SOLID. **Medium** D4 se D7: patterns aur unka asli istemal. **Advanced** D8 se D10: threads, poore system, interview ke round.
- "The requirement changed": ek chalta system milta hai aur naya niyam aata hai; purane aur naye dono tests paas hone chahiye. Interview me yahi poochha jaata hai.
- Hamare paas aas-paas ka jo pehle se hai: Java, C++ aur Python tracks ke class wale chapter, Core CS ke OOP / SOLID / patterns ke choice sawaal, S8 ke cache aur iterator design, `CONCURRENCY` ke 60. Naye sawaal likhte waqt inse takraav `content-launch-dupes.mjs` se aur padh kar dekha jaayega.

## 3. Kaise jaancha jaata hai

Learner ko class ka contract (constructor, methods) milta hai, wo classes likhta hai, aur diya hua program unhe chalata hai. Design ki jaanch bhi tests se, AI ke bharose nahi (tracker ka faisla, 19 Oct 2026: AI sirf salah).

| Kya jaanchna hai | Kaise |
|---|---|
| Sahi vyavhaar | Aam code runner, 18 ya zyada tests |
| Naya type jodne par purana code na badle (open/closed, strategy, factory, visitor) | Driver apni ek nayi class banata hai jo learner ke interface par chalti hai aur use laga deta hai. `if / else` ki seedhi wala hal yahin girta hai |
| Andar ka data bahar na nikle (encapsulation, prototype, memento) | Driver mili hui list ya copy ko badalta hai, phir object ka jawab dekhta hai |
| Kitni baar aur kis kram me bulaya (proxy, observer, command, facade) | Driver ginti rakhne wale nakli saathi deta hai |
| Purane class ka vaada na toote (Liskov) | Wahi tests har subclass par |
| Refactor | Ganda code chalta hua milta hai; nayi zaroorat jodo, aur purana vyavhaar wahi rahe |
| Kai threads | `CONCURRENCY` wala hi tareeka |

**Jo tests nahi dekh sakte** (naam achhe hain ya nahi, class zyada badi to nahi): editorial me aam design galti aur reference ka class diagram; isse pass ya fail nahi hota. AI design review pehle version me nahi hai: har submit par kharcha hai, aur alag faisla chahiye.

**Bhasha:** 295 sawaal **Java, Python, C++ aur JavaScript** charon me (C me class nahi). Threads wale 15 ek-ek bhasha me (Java, C++, Python, 5-5). Class diagram wale 10 choice sawaal. Screen, statement, hint aur editorial English aur Hinglish me.

## 4. Platform me kya badlega

- Naya family `lld`, slug `lld-`: `core/src/problem-families.ts`, `learn-config.ts`, `web/src/learn/screens.ts` (FDE ke turant baad), `LearnProblems.tsx`, `problems-rail.tsx`, `early.ts`, `course-order.ts`, API ke `practice.ts`, `published-content.ts`, `learn-public.ts`, `learn-space.ts`, `public-profile.ts`. Page staff ke on karne tak band.
- Content ka niyam: abhi sawaal ya to paanchon bhasha me hota hai ya ek me (`content-rules.ts`); LLD ke liye "chaar, C ke bina" jodna hai, `content-compact.mjs` me bhi.
- `language-tracks.json` me 11 track (`"family": "lld"`), import ke stage `D0` se `D10`, *Staging admin* me `lld-page-on` / `lld-page-off`.
- Class ka contract (constructor, methods, kya return, kya mana) statement me hi likha hai; workspace me alag "Contract" hissa nahi bana. Class diagram editorial me, sade text me (`=== classes`).
- `system-design@1` ke namoone bhi `lld-` se shuru hote hain; naye slug unse alag rahenge.
- Projects ([#226](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/226)) aur Data Labs ([#228](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/228)) bhi `screens.ts` chhoote hain; jo baad me aaye wo merge kare.

## 5. Kram

1. **P0 Page:** family, tab, content ka niyam, tracks ki file, tests.
2. **P1 Namoona:** ek poora sawaal charon bhasha me ([compact-example-lld.txt](../content/compact-example-lld.txt)), phir brief [SESSION-BRIEF-LLD.md](../content/SESSION-BRIEF-LLD.md). Owner ne sab ek saath maanga, isliye 7 ki jagah ek.
3. **P2 Screenshot wala hissa:** D0 se D6, 227 sawaal, chapter parallel.
4. **P3 Aage ka hissa:** D7 se D10, 93 sawaal.
5. **P4 Jaanch:** har sawaal ek naya checker sirf statement padh kar hal kare (FDE jaisa); light, dark, phone; `npm run check`, `build:clients`, `budget`.
6. **P5 Staging:** owner ki haan ke baad `D0`–`D10` import, phir `lld-page-on`.

**Poora kab:** 320 sawaal charon bhasha me asli judge par paas (threads aur choice wale apni tarah), galat hal pakde jaayein, `if / else` wala hal wahan gire jahan design jaancha ja raha hai, page light / dark / phone par, aur doosre pages par koi `lld-` sawaal na dikhe.

## 6. Staging par live karna (sirf owner ki haan ke baad)

1. PR ka CI hara, `main` me merge, *Deploy API (VM)* aur *Deploy pages (Vercel)* dono hare.
2. *Content import (VM)*, `main` se: `stages` `D0`, `publish` off, `gates` `produce`, `concurrency` `settings`, `reproject` `import`, `visuals` `none`, `staging / parikshaa / demo`. Sab PASS ho to wahi `publish` on.
3. Phir `D1 D2 D3 D4 D5 D6`, phir `D7 D8 D9 D10`, ek khatam hone par hi agla. Web judge ki zaroorat nahi.
4. *Staging admin* → `lld-page-on` (dry run, phir asli). Band: `lld-page-off`.
5. Dekhna: light, dark, phone; har stage ki ginti; ek-ek submit charon bhasha me, ek threads wala, ek choice; doosre pages par koi `lld-` sawaal na ho.
