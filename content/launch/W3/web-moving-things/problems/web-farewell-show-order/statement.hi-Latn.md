Farewell night ka order aakhri ghante tak badalta rehta hai. **`script.js` likho**: show ko draw karo, aur har act ke do buttons se uski jagah badalne do. `acts.js` se tumhe milte hain `acts` (`title` aur `minutes`), `START`, `GUEST`, aur `clock(minutes)` `7:05 pm` jaise time ke liye.

**Har act `#show` me ek `<li>` hai**, jo template `#act-row` se banta hai:

- `.what` me title hai, `.mins` me jaise `15 min`.
- `.time` me shuru hone ka time hai. Pehla act `START` par shuru hota hai, aur har agla tab jab usse pehle wala khatam ho.
- Dono buttons ko title ke saath `aria-label` milta hai: `Move up: Hostel skit` aur `Move down: Hostel skit`.

**Click** us act ko ek jagah upar ya neeche le jaata hai. Order par tiki har cheez dobara sahi hoti hai:

- Shuru hone ke saare times.
- `#guest`, yaani us act ka title jo `GUEST` (7:00 pm) par stage par hai. Jo act theek tabhi shuru hota hai wo stage par hai, jo theek tabhi khatam hota hai wo nahi.
- Pehle act ka `Move up` aur aakhri act ka `Move down` `disabled` hain. Baaki nahi.

**Focus** usi act ke usi button par rehta hai. Agar wo button ab disabled hai, to focus us act ke doosre button par jaata hai.

**Example.** `Move up: Thank-you speech` speech ko chauthi jagah laata hai, `7:00 pm` par. `Band set` ab aakhri hai, `7:05 pm` par, aur `#guest` kehta hai `Thank-you speech`.
