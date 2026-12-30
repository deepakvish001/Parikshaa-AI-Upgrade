Ek coaching centre ki mahine ki report. Ye register se banti hain, ek dheeme store se jise poora centre use karta hai.

Report `{{main}}` me banti hain. **Aap sirf `{{main}}` badalte ho, aur kuch nahi.**

## Log kya kehte hain

1. "Evening ki report me umar nikal jaati hai, aur tab tak gate ki machine khadi rehti hai."
2. "Nau baje dason teacher wahi report kholte hain. Tab kai minute tak poore centre me kuch nahi hilta."
3. "Maine July khola, phir June. June me July ke number dikhte hain."
4. "Subah maine Aman ke marks theek kiye. Shaam ko report me ab bhi purane hain."

## Ise kya karna hai

| Request | Sahi jawab | Galat ho to |
|---|---|---|
| `GET /reports/:batch/:month`, mahina jaise `2026-07` | `200`, `batch`, `month`, `average`, `students` | `404` `no_such_batch`, `503` `store_down` |
| `POST /marks/:batch`, `student` (id), `day`, `marks` ke saath | `200`, `{}` | `404` `no_such_student` |

`students` me har ek ke paas `name`, `present` (kitne din aaya), `average` aur `best` hai. Average poora number hai, point ke baad wala kaat diya jaata hai. Report ka `average` batch ke saare marks ka hai. Marks hi na hon to `average` aur `best` `null` hain. Aaj ke number sahi hain: wo wahi rehne chahiye, usi kram me.

Server khud `GET /store` par batata hai ki register ne kya gina: `lists` (batch ke students kitni baar diye), `reads` (saare read, wo bhi) aur `most` (ek samay me sabse zyada read). `POST /store` ginti naye sire se shuru karta hai, aur `down` ke saath har read ko fail karta hai.

## Seema

1. Nayi report students ki list ek baar padhti hai, aur phir har shuru hue 50 students ke liye zyada se zyada ek baar. 120 students ke liye ye kul 4 read hain.
2. Ek report ke do read ek hi samay par kabhi nahi hote.
3. Kai log ek hi pal me wahi report maangein to wo ek baar banti hai.
4. Bani hui report rakhi jaati hai, har batch ka har mahina alag. Phir se maangne par koi read nahi lagta.
5. Marks save ho gaye to agle maangne wale ko naye number milte hain. Baaki har report rakhi rehti hai.
6. Error nahi rakha jaata: agla maangne wala nayi koshish karvata hai.

## Aapko kya mila hai

| Call | Kya karta hai |
|---|---|
| `{{students}}` | Batch ke students, ya kuch nahi. Ek read |
| `{{day}}` | Ek student, ek din. Ek read |
| `{{month}}` | 50 tak students ke liye mahine ke saare likhe hue din. Ek read |
| `{{save}}` | Marks likhta hai. Jab tak pura na ho, baaki log purane padhte hain |

Jis student ka koi din likha hi nahi, wo `month` ki rows me nahi hai.
