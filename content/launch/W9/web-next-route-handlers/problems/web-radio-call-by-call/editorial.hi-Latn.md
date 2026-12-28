## Jawab jo abhi poora nahi hua

`Response` tab bhi nikal sakta hai jab uski body abhi ban rahi ho. Tab body ek `ReadableStream` hoti hai, aur handler turant return kar deta hai:

```ts
const lines = new ReadableStream<Uint8Array>({
  async pull(controller) { … },
  cancel() { … },
});
return new Response(lines, { headers });
```

`pull` tab bulaya jaata hai jab ek aur tukde ki jagah ho. Wo ek call ka wait karta hai, ek line daalta hai, aur phir se bulaye jaane tak uska kaam khatam. Isliye memory me kuch jama nahi hota, aur dheema sunne wala bas `pull` ki calls kam kar deta hai.

Pehla version sab kuch `return` se **pehle** await karta tha. Farak yahi hai: uske pehle jo await ho wo poora jawab rokta hai, stream ke andar jo await ho wo sirf agli line.

## Lines kyun

Network tukdon ko alag nahi rakhta. Do lines saath aa sakti hain, ya ek ki aadhi. Isliye lene wale ko ek nishaan chahiye, aur line break achha nishaan hai: `JSON.stringify` value ke andar asli line break kabhi nahi chhodta, wo `\n` ko do signs me likhta hai. Isiliye haath se jodi hui line khatarnaak hai. Is form ko NDJSON kehte hain, JSON jisme har value ke baad line break ho.

## Khatam hone ke teen tareeke

- **Din khatam.** `next()` `null` deta hai: radio band karo, stream band karo.
- **Radio fail.** Status 200 kab ka ja chuka hai, isliye ab 500 nahi ho sakta. Error `pull` se bahar nikle to connection toot jaata hai, aur koi use kharab network se alag nahi kar sakta. Ek aakhri line batati hai ki kya hua, aur jawab theek se khatam hota hai.
- **Sunne wala chala gaya.** Tab `pull` ko phir koi nahi bulata, aur loop ke baad ki lines kabhi nahi aati. Iska pata sirf `cancel` ko chalta hai.

Teesra sabse zyada bhoola jaata hai, kyunki sab kuch chalta rehta hai. Server bas din-ba-din dheema hota hai: koi radio, database connection ya language model ka paid jawab un logon ke liye chalta rehta hai jo page kab ka band kar chuke.

## Ek aur tareeka

`async` generator padhne me seedha hai: `yield` wala loop, aur safaai ke liye `finally`. Par jo generator agli call ka wait kar raha hai use beech me roka nahi ja sakta, isliye uska `finally` der se aata hai. `request.signal` batata hai ki sunne wala ja chuka hai, aur wahan radio turant band ho sakta hai.

## Ye kab sahi hai

Ek hi disha ki khabar ke liye stream karne wala handler kaafi hai: lambe kaam ki progress, log, kisi model ke shabd. Page ka bas ek hissa dheema ho to `Suspense` lo; tab streaming Next.js tumhare liye karta hai.

[[code-tabs]]
