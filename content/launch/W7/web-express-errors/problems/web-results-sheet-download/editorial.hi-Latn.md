## Idea

Har jawab me ek jagah aati hai jahan se lautna nahi hota. Status aur headers body ke pehle tukde ke saath nikal jaate hain. Us jagah se **pehle** error ab bhi saaf `500` ban sakta hai. Uske **baad** caller `200` padh chuka hai, aur ek hi imaandaar kaam bachta hai: jawab ko poora mat karo.

Caller ye dekh sakta hai. Jis body ki lambai pata nahi, use Express chunks me bhejta hai, aur aakhri chunk ke baad ek chhota end mark aata hai. Connection kat jaaye to mark nahi aata, aur browser kehta hai ki download fail hua.

## Ek-ek kadam

**1. Pehli line ka intezaar.**

```js
const first = await sheet.next();
res.type("text/csv");
res.write(first.value);
```

`openSheet` async generator hai, isliye `next()` ek line deta hai. Wo throw kare to abhi kuch gaya nahi hai, aur Express 5 error ko hamare handler tak le aata hai. Type uske baad set hota hai, aur ye bhi zaroori hai: `res.json` pehle se rakhe type ko nahi badalta, isliye error `text/csv` bankar jaata.

**2. Baaki `pipeline` se.** Wo sheet aur jawab ko aapas me baandh deta hai:

| Kya hua | `pipeline` kya karta hai |
|---|---|
| sheet fail hui | jawab ko destroy karta hai, yaani connection kat jaata hai |
| caller ne connection kaat diya | sheet wala loop khatam karta hai, to uska `finally` chalta hai |
| caller dheere padhta hai | jagah banne tak nayi line nahi maangta |

Pehle do case me uska promise reject hota hai, aur error hamare handler me aata hai.

**3. Handler pehle poochta hai.** `res.headersSent` true ho to sirf `res.destroy()` bachta hai. `next(err)` bhi utna hi theek hai: Express ka apna handler wahi flag dekhta hai, error log me likhta hai aur connection kaat deta hai.

**4. Caller chala gaya, to ye fault nahi.** `pipeline` ise `ERR_STREAM_PREMATURE_CLOSE` kehta hai. Jawab lene wala koi hai hi nahi, isliye handler wapas laut jaata hai.

## Aam galtiyan

- **Har cheez ke liye `pipeline`.** Pehli hi line fail ho to bhi wo jawab ko destroy kar deta hai, aur `500` bhejna mumkin nahi rehta.
- **`catch`, phir `res.end()`.** End mark likh jaata hai, aur aadhi sheet poori maan li jaati hai. Ye sabse bura case hai, kyunki kisi ko pata hi nahi chalta.
- **`Readable.from(sheet).pipe(res)`.** Jawab band hone par `pipe` apne source ko band nahi karta. Har jaldbaaz caller peeche ek khuli sheet chhod jaata hai.
- **Loop jo sirf likhta hai.** Jo jawab kisi ko mil hi nahi raha, usme likhne par yahan koi error nahi aata, isliye loop poori 600 lines padh jaata. `res.destroyed` dekho.
- **Pehle sab jama karna.** Errors aasaan ho jaate hain, par ek badi sheet memory bhar deti hai.

Kaam par lamba export aksar pehle file me jaata hai, aur poora hone par caller ko link milta hai.

## Poora solution

[[code-tabs]]
