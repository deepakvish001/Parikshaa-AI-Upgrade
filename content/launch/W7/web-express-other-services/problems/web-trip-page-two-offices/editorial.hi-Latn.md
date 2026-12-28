## Idea

Ek bhi line likhne se pehle har service ke baare me poocho: **iske bina page kisi kaam ka hai?** Seats ke bina, nahi. News ke bina, haan. Isliye dono ke fail hone par alag kaam hota hai, aur jawab saaf batata hai ki kya gayab hai. Khaali list ek chhota jhooth hoti: "raasta saaf hai", jabki sach ye hai ki hame kisi ne bataya hi nahi.

## Ek-ek kadam

**1. Ek call ke liye ek helper.** Wo JSON deta hai, ya aisa error throw karta hai jisme status hota hai. Dono office isi se chalte hain.

**2. Dono se poocho, phir dono ka intezaar karo.** Ek ke neeche ek do `await` apna waqt jod dete hain. Pehle dono shuru karo:

```js
const [seats, news] = await Promise.allSettled([
  ask(`${SEATS_URL}/trips/${part}`),
  ask(`${NEWS_URL}/trips/${part}`, { signal: AbortSignal.timeout(limit) }),
]);
```

`Promise.all` pehli hi failure par haar maan leta hai aur achha aadha hissa bhi phenk deta hai. `Promise.allSettled` kabhi fail nahi hota: har result me `status` hota hai, aur `value` ya `reason`.

**3. Pehle wo jo zaroori hai.** `seats` reject hua to page wahin khatam: office ne kaha ho to `404`, warna `502`.

**4. Phir wo jiske bina kaam chalta hai.** Reject hua `news` `null` ban jaata hai aur uska naam `missing` me jaata hai. Time limit bhi yahin lagti hai: bahut der se aayi khabar, na aayi khabar jaisi hi hai.

## Aam galtiyan

- **Sab ke liye `Promise.all`.** Ek sust news office poora page band kar deta hai.
- **Ek ke baad doosri call.** Jawab sahi hai, par waqt dugna lagta hai.
- **`catch(() => [])`.** Chhota hai, par "koi khabar nahi" aur "hame pata nahi" ka fark mit jaata hai.
- **Dono shuru karke pehle seats ka await.** Seats ke intezaar me agar news toot jaaye, to uska error pakadne wala abhi koi nahi. Node ise unhandled rejection kehta hai aur **program band kar deta hai**. Promise ko usi pal sambhalo jab use shuru karo.

Kaam par aisa page ye bhi ginta hai ki koi hissa kitni baar gayab tha, taaki kisi ki nazar pade.

## Poora solution

[[code-tabs]]
