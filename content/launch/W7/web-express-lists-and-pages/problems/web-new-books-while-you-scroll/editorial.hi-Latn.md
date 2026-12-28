## Idea

Page number upar se ginta hai: "teen chhodo, teen do". Par yahan upar ka sira hi hilta hai. Chhah kitabein dekho, sabse nayi pehle, teen-teen ke pages me:

| Kya hua | List | Page 2 | Buyer |
|---|---|---|---|
| Page 1 `F E D` tha | `F E D C B A` | `C B A` | sab dekhta hai |
| Page 1 ke baad `G` judi | `G F E D C B A` | `D C B` | `D` do baar dekhta hai |
| Page 1 ke baad `F` biki | `E D C B A` | `B A` | `C` kabhi nahi dekhta |

Isliye ye yaad mat rakho ki usne **kitni** dekhi, ye rakho ki wo **kahan ruka**: "`D` ke baad". `D` ke upar kuch bhi ho, uske aage wahi rehta hai. Aisi yaad rakhi jagah ko cursor kehte hain.

## Ek-ek kadam

**1. Aisa kram jisme koi barabari na bache.** Do kitabon ka time ek ho sakta hai, isliye faisla `id` karti hai. Ab har kitab ki theek ek jagah hai.

**2. Cursor me wo sab ho jo kram dekhta hai**: time aur `id`. Sirf time ho to do hi raaste hain: `<`, jo us minute ki baaki kitabein gira deta hai, ya `<=`, jo kuch ko dobara bhejta hai.

**3. Compare karo, dhoondho mat.** Wo kitabein lo jo cursor ki jagah ke baad aati hain:

```js
books.filter((book) => inFeedOrder(place, book) < 0);
```

Ab us kitab ki khud zaroorat hi nahi, isliye wo bik bhi sakti hai. Sort aur compare ek hi function karta hai; dono me kabhi jhagda nahi ho sakta.

**4. Aage kuch hai?** Kaatne se pehle dekho: `limit` se zyada kitabein bachi hain to aage kuch hai. Warna `next` `null` hai.

**5. Use address ke laayak banao, aur wapas aane par jaancho.** Time me `+` hai, jise address space padhta hai. `base64url` me sirf safe signs hain. Ye na raaz hai na taala: koi bhi ise padh sakta hai ya naya likh sakta hai. Isliye jo wapas aata hai wo baaki input jaisa hi hai. Kya uska roop wahi hai jo hum likhte hain? Nahi to `400`.

## Aam galtiyan

- **Dekhi hui kitabon ki ginti ko cursor bana dena.** Dikhta alag hai, par ginta ab bhi upar se hi hai.
- **Aakhri `id` ke saath `findIndex`.** Wo kitab bikte hi `-1` milta hai, aur `-1 + 1` matlab shuruaat: buyer phir pehle se dekhta hai.
- **Har buyer ki list memory me rakhna.** Wo har buyer ke saath badhti hai, aur restart ke baad gayab.

Iski keemat: koi seedhe page 40 par nahi ja sakta. Feed ke liye theek hai; page buttons wali table me numbers hi rakho. Database me bhi cursor tez hai: time aur id ke index se wo seedhe apni jagah pahunchta hai, jabki "skip 100000" un sab ke paas se guzarta hai.

## Poora solution

[[code-tabs]]
