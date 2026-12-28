## Idea

Kai fields wala index **ek hi** list hai, pehli field se sorted, phir pehli ki har value ke andar doosri se, aur aage bhi aise hi. Isliye fields kis order me likhi hain, usi se sab tay hota hai. Socho ki us list par chalte hue database ko kya milta hai.

Sawaal me teen tarah ki fields hain:

| Tarah | Fields | Kya chahiye |
|---|---|---|
| ek value ke barabar | `bench`, `status` | seedhe ek block par jao |
| order deti hai | `takenOn` | block pehle se sorted ho |
| range | `minutes` | jo fit nahi, use chhodo |

Guideline hai **equality, sort, range**: index me inhe isi order me rakho.

## Ek-ek kadam

**1. Barabar wali pehle.** Aage `bench, status` ho to bench B-2 ke saare waiting jobs saath me hote hain. In dono me se pehle kaun hai, isse yahan fark nahi padta.

**2. Phir order.** Is block ke andar entries `takenOn` se lagi hain. Pehli sabse purani hai, isliye database wahin se chalta hai aur dasvi fit hone wali par ruk jaata hai.

**3. Range aakhir me.** Raaste ki kuch entries me `minutes` zyada hain. Number entry me hi likha hai, isliye ye dekhne ke liye job nikaalna nahi padta. Isiliye `looked` aur `given` barabar hain, jabki `keys` thoda zyada hai.

## Range order se pehle kyun nahi?

`bench, status, minutes, takenOn` me block lambai se laga hai: pehle saare 15 minute wale, phir saare 20 wale. Har lambai ke andar dates order me hain, par sabko milakar nahi. Database ko fit hone wali **har** entry par chalkar un sab ko sort karna padta hai, sirf das dene ke liye.

## Order sabse pehle kyun nahi?

`takenOn` aage ho to bhi sort nahi lagta. Busy bench par to achha bhi dikhta hai, kyunki har doosri entry usi ki hai. Shaant bench ke liye database baaki sabke jobs ke paas se guzarta hai. **Index ko kam milne wali value se bhi test karo**, sirf aam wali se nahi.

## Kab nahi

Ye guideline hai, kanoon nahi. Agar range se bas mutthi bhar nikalte hain, jaise hazaaron me se teen jobs, to un teen ko sort karna sab par order me chalne se sasta hai. Tab range sort se pehle aa sakti hai. Apne asli data ke saath `keys` aur `looked` dekho.

## Aam galtiyan

- **Har field ka alag index.** Aise sawaal ke liye database aam taur par ek hi leta hai aur baaki kaam haath se karta hai.
- **Purana index rehne dena.** `{ bench: 1 }` naye wale ki shuruaat hi hai, isliye wo kuch zyada nahi kar sakta, phir bhi har write use up to date rakhti hai.

## Poora solution

[[code-tabs]]
