**`script.js` likho** jo farewell show draw kare aur har act ke do buttons uski jagah badlein. `acts.js`: `acts` (`title`, `minutes`), `START`, `GUEST`, aur `7:05 pm` jaise time ke liye `clock(minutes)`.

**Har act `#show` me ek `<li>`**, template `#act-row` se:

- `.what` me title, `.mins` me jaise `15 min`.
- `.time` me start. Pehla `START` par, har agla pehle wale ke khatam hone par.
- Dono buttons par title wala `aria-label`: `Move up: Hostel skit`, `Move down: Hostel skit`.

**Click** act ko ek jagah upar/neeche. Order se judi cheezein dobara sahi:

- Saare start times.
- `#guest`: `GUEST` (7:00 pm) par stage wale act ka title. Theek tabhi shuru hone wala stage par, theek tabhi khatam hone wala nahi.
- Pehle ka `Move up` aur aakhri ka `Move down` `disabled`. Baaki nahi.

**Focus** usi act ke usi button par. Wo disabled ho to doosre button par.

**Example.** `Move up: Thank-you speech`: speech chauthi, `7:00 pm`. `Band set` aakhri, `7:05 pm`, `#guest` `Thank-you speech`.
