## Idea

Node ka loop **phases** me ghoomta hai. Yahan teen kaam ke hain: **timers** (`setTimeout`), **poll** (file padh li gayi, uska callback chalta hai) aur **check** (`setImmediate`). Kisi bhi phase me har ek callback ke baad Node pehle ruke hue saare promises khatam karta hai, unki chain kitni bhi lambi ho.

Hamara code `readFile` ke callback ke andar chalta hai, yaani hum poll me khade hain. Aage ka order pakka hai: saare promises, phir check, phir naya round jo timers se shuru hota hai. "Sab check ho gaya" aur "bell" ke beech ki jagah check phase hi hai.

## Ek-ek kadam

**1. High nadiyan chuno.** `>=` lagao, kyunki red mark par khada level bhi gina jaata hai.

**2. Har siren ke liye ek immediate.** Jo immediates abhi ruke hue hain, wo sab ek hi check phase me apne order me chalte hain. Do ke beech me promises khatam kiye jaate hain, isliye gaon ka jawab agle siren se pehle aata hai:

```js
for (const { post } of high) setImmediate(() => desk.siren(post));
```

**3. Diary ek timer hai.** Bell pehle set hui thi, utni hi delay ke saath. Barabar delay wale timers usi order me chalte hain jisme set hue, isliye diary bell ke baad aati hai.

## Aam galtiyan

- **`queueMicrotask` ya `then`.** Tumhara kaam promises me mil jaata hai jabki chain abhi badh rahi hai, isliye siren aakhri slip check hone se pehle baj jaata hai.
- **Siren ke liye `setTimeout(…, 0)`.** Wo bell ke peeche khada hota hai.
- **Immediate ke andar se naya immediate.** Wo agle round ka intezaar karta hai, aur timers pehle aate hain: do siren ke beech bell baj jaati hai.
- **Is order par har jagah bharosa.** Program ke top-level code me `setTimeout` 0 aur `setImmediate` kisi bhi order me aa sakte hain. Ye sirf `readFile` jaise callback ke baad pakka hai.

## Poora solution

[[code-tabs]]
