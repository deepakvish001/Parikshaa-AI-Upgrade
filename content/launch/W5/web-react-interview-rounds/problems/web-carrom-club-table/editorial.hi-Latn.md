## Idea

Chaar shikayatein, chaar chhoti wajah. Inme se teen asal me ek hi sawaal hain: **ye value page ki kaunsi drawing se aayi hai?** Har drawing apna `boards`, apna `question` aur apne functions banati hai. Jo cheez ek drawing se zyada jeeti hai, wo purane wale rakh leti hai.

## Kadam dar kadam

**1. Note jo jagah badalta hai.** `key={place}` kehta hai "pehli row pehli row hai". Pehla board hatao to React usi row ko, uske note ke saath, rakh leta hai aur us par doosri jodi ka naam likh deta hai. Board ka apna naam do:

```tsx
<BoardRow key={board.id} … />
```

**2. Keys.** Effect ki list khaali hai, isliye uska listener hamesha pehli drawing ka rehta hai. Use pehla `chosen` aur pehla `boards` pata hai. Do sudhaar hain, aur dono chahiye: sabse naye points se gino, aur naye board ke liye naya listener banao.

```tsx
setBoards((now) => now.map(…));
}, [chosen]);
```

**3. Order.** `sort` usi array ko badalta hai jis par use bulaya, aur wo array state hai. Copy ko sort karo: `[...boards].sort(…)`. Tab entered order kabhi nahi khota.

**4. Sawaal jo rukta nahi.** `{ day }` har drawing me naya object hai, isliye effect ko har baar badlav dikhta hai: poochho, jawab, draw, phir poochho. Seedhe text `day` par depend karo aur object andar banao.

## Aam galtiyan

- **Khaali list aur cleanup dono hata dena.** Har drawing ek aur listener jodti hai, aur ek press kai points deta hai.
- **Sirf naye points, naya board nahi.** Keys ginti sahi karti hain, par galat jodi ke liye.
- **Sort ki hui list ko save karna.** Most points first sahi dikhta hai, par As entered ke paas lautne ko kuch nahi.
- **Sudhaar me `wanted` kho dena.** Saturday se jaldi Sunday par jao, to Saturday ka dheema jawab aakhir me aakar jeet jaata hai.

## Interview me

Pehle paanch minute har shikayat ko khud karke dekhne me lagao, aur jo dikhe wo bolo. Phir ek-ek karke theek karo, sabse chhota badlav pehle: key, copy, din, aur keys aakhir me. Naam badalna aur safai ant ke liye chhodo. Interviewer dekhta hai ki code se pehle wajah ek vaakya me aati hai ya nahi, aur har sudhaar ke baad tum purani chalti cheezein phir se aazmate ho ya nahi.

## Poora solution

[[code-tabs]]
