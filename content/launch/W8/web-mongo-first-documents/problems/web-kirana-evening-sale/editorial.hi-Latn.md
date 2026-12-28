## Idea

JSON me sirf text, number, `true`, `false`, `null`, list aur object hote hain. MongoDB me isse zyada hai, jaise asli date. Isliye file aur database ke beech tumhara code khada hai, aur wo ek baar tay karta hai ki har value asal me **kya hai**. Baad me jo bhi poocha jaaye, "aaj ki sales", "hafte ka total", sab isi par tika hai.

## Ek-ek kadam

**1. Date.** `new Date(sale.at)` text ko uske `+05:30` ke saath padhta hai aur ek bilkul sahi pal rakhta hai. Driver use date ki tarah save karta hai. Text rehne par alag zones ke do time letter dar letter compare hote.

**2. Paisa.** `Number("19.99") * 100` `1998.9999999999998` hai, kyunki zyadatar decimals bilkul exact nahi rakhe ja sakte. Sabse paas wala poora number hi sahi hai:

```js
paise: Math.round(Number(sale.rupees) * 100)
```

Iske baad sirf poore paise jude jaate hain, aur kuch khota nahi. Wazan `1.5` reh sakta hai: wo naapa jaata hai, gina nahi jaata.

**3. Phone.** "Hai hi nahi" aur "poocha nahi gaya" do alag baatein hain. Pehli `null` hai, doosri me field hota hi nahi. Isliye field tabhi jodo jab file me tha, `if (sale.phone !== undefined)` se.

## Aam galtiyan

- **`Math.floor`, ya bilkul round na karna.** Bahut se amounts sahi nikalte hain, aur kuch me ek paisa kam ho jaata hai ya lamba decimal reh jaata hai.
- **`at` ko text rakhna.** List me theek dikhta hai, par database ke liye wo date nahi hai.
- **Hamesha `phone: sale.phone` likhna.** Jo key hai hi nahi wo `undefined` deti hai, aur wo `null` ban kar save hota hai: ab dukaan samajhti hai ki customer ke paas phone nahi hai.
- **`if (sale.phone)`.** `null` true nahi hai, isliye customer ka saaf jawab kho jaata hai.

## Poora solution

[[code-tabs]]
