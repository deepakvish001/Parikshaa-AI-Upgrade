## Idea

Index ek doosri, sorted list hai jise database **har write par** sahi rakhta hai. Nau indexes ka matlab hai ki ek naya job khud ke alawa nau lists me likha jaata hai. Isliye index ko apni jagah kamaani padti hai, aur wo do tarah se fail hota hai: koi use maangta nahi, ya koi doosra uska kaam kar deta hai.

## Index ki shuruaat kaafi kyun hai

`{phone: 1, takenOn: -1}` pehle phone se sorted hai. Ek phone ki saari entries saath me hain, jaise `{phone: 1}` me. Isliye lamba wala chhote ke har sawaal ka jawab deta hai. Ulta nahi chalta, aur beech se bhi nahi: `{promised: 1}`, `{status: 1, promised: 1}` ki shuruaat nahi hai.

**Directions.** MongoDB index par aage bhi chal sakta hai aur peeche bhi, isliye saari directions ulti kar do to index wahi rehta hai. Ek field ke liye iska matlab hai ki direction se koi fark nahi padta. Do ke liye, `{brand: 1, takenOn: 1}` brand badhte hue aur date ghatte hue nahi de sakta.

## Ek-ek kadam

1. **Khaas wale alag rakho.** Unique index ek niyam hai, sirf padhne ki madad nahi. TTL index purane documents delete karta hai, aur wo kaam `ops` me nahi ginta. Sparse ya partial kuch documents chhod deta hai, isliye wo kabhi poore index ki jagah nahi le sakta.
2. **Unused nikaalo.** Do dates ka `now - since` milliseconds deta hai.
3. **Jo bacha usi ko milao**, aur sirf usi ko. Agar `{day: 1, till: 1}` unused hokar jaata hai, to use `{day: 1}` ko saath nahi le jaana chahiye.
4. **Do jo ek doosre ko cover karein:** list me jagah faisla karti hai, taaki ek bache.

## Kaam par

Hamare niyam savdhaan hain, perfect nahi. `$indexStats` sirf ek server par ginta hai: replica set me har member se poocho, kyunki reports kisi aur par chal sakti hain. Jo index saal me ek baar wali report ko chahiye, uski ginti March me 0 hai. Alag `collation` wale indexes bhi ek doosre ki jagah nahi lete. Isliye pehle index ko `hideIndex` se **chhupao**: queries use karna band kar deti hain, par wo up to date rehta hai aur turant wapas aa sakta hai. Ek-do shaant hafte baad drop karo.

## Aam galtiyan

- Restart ke kuch din baad **zero par bharosa**.
- **`if (index.expireAfterSeconds)`**: 0 ek asli aur aam value hai.
- **Fields ke set milana**, jabki order hi asli baat hai.

## Poora solution

[[code-tabs]]
