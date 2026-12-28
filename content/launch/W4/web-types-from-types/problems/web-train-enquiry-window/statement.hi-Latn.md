Station par do boards aur ek clerk server se baar-baar wahi baatein poochhte hain. **`enquiry.ts` me do types aur do functions likho.** Baaki files fixed hain; pehle `server.ts` padho.

- `Question`: `runningStatus` ke arguments. `Status`: uska promise jo deta hai. Dono ko `typeof runningStatus` se nikaalo; fields dobara mat likho.
- `statusLine(question, status)` deta hai `421 today: platform 3, 10 min late`. Platform `null` ho to `platform not given yet`; 0 minute ho to `on time`.
- `remember(ask)` promise dene wala koi bhi function leta hai, aur waise hi arguments aur waise hi jawab wala function wapas deta hai:
  - Pehle poochhe gaye sawaal ko pehle wala jawab milta hai, `0` ho tab bhi; server se dobara nahi poochha jaata.
  - Wahi sawaal **ek hi pal me** do baar aaye to bhi ek hi baar poochha jaata hai.
  - Fail hua jawab nahi rakha jaata: agli koshish phir se poochhti hai.

Do sawaal ek jaise tab hain jab unke saare arguments barabar hon, usi order me. Arguments texts aur numbers hote hain.

Type me `(...args: A) => Promise<R>`, jahan `A extends readonly unknown[]` hai, kisi bhi arguments wale function par baithta hai: `A` un arguments ki list hai.

`rules.ts` me aisi calls hain jinhe tumhari types ko rokna hai, har ek `@ts-expect-error` ke neeche. `enquiry.ts` me `any` ya `as` mat lagao.

**Example.** Page khulte hi dono boards 421 ke aaj ka haal poochhte hain. Dono par upar wali line aati hai, aur neeche `status 1, seats 0, notice 0`.
