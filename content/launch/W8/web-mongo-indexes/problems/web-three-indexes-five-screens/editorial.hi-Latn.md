## Idea

Screens se shuru mat karo, is se shuru karo ki **wo kis field ko ek value par rakhti hain**. Do branch ko, do technician ko, ek kisi ko nahi. Jo screens ek hi field ko rakhti hain wo us field se shuru hone wala index share kar sakti hain. Isse teen groups bante hain, aur teen indexes.

Index ke andar fields ke order ka ek achha niyam hai: pehle jo **barabar** hai, phir jo **sort** hota hai, phir jo **range** hai. Aur aakhir me wo jo sirf padha jaata hai.

## Ek-ek kadam

**1. Branch.** `/numbers` koi document nahi khol sakti, isliye `branch` pehle aana chahiye aur `status` bhi index me hona chahiye. `/queue` ko `promised` order me chahiye. Do jawab sahi hain:

| Index | `/queue` use kaise padhti hai |
|---|---|
| `{branch: 1, status: 1, promised: 1}` | do hisse, waiting aur in work, dono order me; MongoDB unhe milata hai (SORT_MERGE), lagbhag 20 keys |
| `{branch: 1, promised: 1, status: 1}` | ek hissa order me, baaki states ko keys me hi chhodte hue; yahan 30 se 50 |

Aage jitne zyada khatam jobs pade hon, doosra utna kharab hota jaata hai.

**2. Technician.** `/book` `takenOn` par sabse naye sire se chalti hai; index dono taraf se padha ja sakta hai. `/month` usi list ka ek tukda leti hai. `bill` aakhri field ho to uska total sirf keys se aa jaata hai. Ise **covered** query kehte hain: `looked` 0 hai, aur jawab se `_id` hatana padta hai.

**3. Brand upar, bill neeche.** `{brand: 1, bill: -1}` sahi baithta hai, aur `{brand: -1, bill: 1}` bhi, jab use aakhir se padho. `{brand: 1, bill: 1}` nahi: ulta karne par dono ulte hote hain.

## Index ka kharcha kya hai?

Naya job ek document hai aur har index me ek entry: teen aur `_id_` ke saath chaar entries, paanch ke saath chhah. `status` badle to har us index me entry hilti hai jisme wo hai. Isliye aakhri field, jo sirf padhne ke liye hai, wo bhi free nahi: use us screen ke liye jodo jo din bhar khulti hai.

## Kab share na karein

Agar ek screen har second khulti hai aur doosri mahine me ek baar, to pehli ke liye banao aur doosri ko intezaar karne do.

## Aam galtiyan

- **Ek-ek field ke teen indexes.** MongoDB aam taur par ek query ke liye ek hi index leta hai; baaki filter aur sort wo khud karta hai.
- **`status` sabse aage**, kyunki queue use maangti hai. Phir `/numbers` ke liye shuruaat hi nahi bachti.
- **IXSCAN par bharosa.** Index use hua, phir bhi 500 documents khule ho sakte hain. `looked` aur `keys` padho.

## Poora solution

[[code-tabs]]
