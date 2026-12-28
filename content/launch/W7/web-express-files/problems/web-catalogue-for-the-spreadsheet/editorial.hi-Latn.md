## Idea

Jawab do hisson me jaata hai: pehle status aur headers, phir body, tukda-tukda. **Pehle tukde ke baad status badla nahi ja sakta.** Isliye failure do tarah ke hain. Jab tak kuch nahi bheja, saaf 500 do. Uske baad imaandaar ishaara ek hi bachta hai: connection kaat dena.

## Ek-ek kadam

**1. Ek cell.** Quotes tabhi chahiye jab cell me comma, `"` ya line break ho. `value ?? ""` `null` aur gayab value ko khaali karta hai; `value || ""` to `0` wali price bhi mita deta.

**2. Jawab ko chhune se pehle pehli kitaab lo.**

```js
const books = readBooks();
const first = await books.next();
```

Jo source shuru se hi toota hai wo yahin tootega, jab 500 dena abhi mumkin hai. Type is kadam ke baad hi lagao: `res.json` pehle se lage type ko rehne deta hai, aur error `text/csv` bankar chala jaata.

**3. Lines ek-ek karke banao.** `async function*` agli line tabhi banata hai jab koi maange. Isliye poori catalogue kisi ko pakad kar nahi rakhni padti.

**4. Caller ki chaal se bhejo.** `res.write` kabhi mana nahi karta. Caller dheema ho to wo text memory me rakh leta hai aur `false` lautata hai, aur zyadatar code dekhta hi nahi. `pipeline` dekhta hai: jab tak jawab me phir jagah na ho, wo agli line nahi maangta.

**5. Imaandaari se tooto.** Raaste me source throw kare to `pipeline` jawab ko destroy kar deta hai. Body ka aakhri nishaan kabhi nahi jaata, isliye browser failed download batata hai aur `fetch` throw karta hai.

## Aam galtiyan

- **`finally` ya `catch` me `res.end()`.** Buyer ko 200 aur aadhi kitaabon wali saaf file milti hai, aur kisi ko kabhi pata nahi chalta.
- **Aakhir me `lines.join("\n")`.** Teen kitaabon par theek. Teen lakh kitaabon aur das callers par server ki memory khatam.
- **Akela `await once(res, "drain")`.** Chalta hai, par caller chala jaaye to `drain` kabhi nahi aata aur function hamesha intezaar karta rehta hai. `pipeline` ye bhi dekh leta hai.

Kaam par log cells ke liye aksar `csv-stringify` jaisa package lete hain. Tab do baatein poochho: Excel Hindi sahi tabhi dikhata hai jab file byte order mark se shuru ho, aur `=` se shuru hone wala cell formula ki tarah chalta hai, jo khatra hai jab titles anjaan log likhte hain.

## Poora solution

[[code-tabs]]
