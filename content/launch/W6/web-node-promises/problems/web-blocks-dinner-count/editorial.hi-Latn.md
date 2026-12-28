## Idea

Promise khud kaam nahi hai. Wo us kaam ki parchi hai jo **shuru ho chuka hai**. Call tab shuru hoti hai jab tum `askPlates("A")` likhte ho; `await` sirf uske jawab ka intezaar karta hai.

Isliye sab kuch is par hai ki `await` kahan khada hai. Loop ke andar ho to agli call pichhli ke khatam hone se pehle shuru nahi ho sakti, aur intezaar judta jaata hai: 180 + 60 + 240 + 120 ms. Pehle saari calls shuru karo aur baad me ruko, to utna hi rukna padta hai jitna sabse dheeme ko lagta hai, 240 ms.

## Ek-ek kadam

**1. Sab shuru karo.** `map` bina ruke har block ke liye `askPlates` chalata hai aur promises ki list deta hai:

```js
const calls = blocks.map((block) => askPlates(block));
```

**2. Poori list ka intezaar karo, ek hi tool se.**

- `Promise.all` kehta hai "mujhe har ek chahiye". Pehla rejection intezaar khatam kar deta hai, aur achhe jawab bhi haath se jaate hain.
- `Promise.allSettled` kehta hai "batao har ek ka kya hua". Wo kabhi reject nahi hota.

Raju block C ke bina bhi khana bana sakte hain, isliye `allSettled` sahi baithta hai.

**3. Print karo.** Dono tools list ka order rakhte hain, jawab aane ka nahi. Jawabon me jagah `i` wala `blocks[i]` ka hai.

Ye bhi utna hi sahi hai: `map` ke andar har call ko uska apna `catch` do, phir `Promise.all` lagao. Uske baad list ka koi promise reject ho hi nahi sakta.

## Aam galtiyan

- **`blocks.forEach(async …)`.** `forEach` ko jo promises wapas milte hain unhe wo phenk deta hai, isliye koi nahi rukta. `Total: 0` sabse pehle print hota hai.
- **`map` ke andar print karna.** Tab lines us order me aati hain jisme blocks jawab dete hain.
- **Sab shuru karke loop me `try` ke saath `await`.** Dikhta safe hai. Par jab tak tum A ka intezaar kar rahe ho, block C reject ho sakta hai, aur use abhi koi sun nahi raha. Aise unhandled rejection par Node program khatam kar deta hai. `allSettled` shuru se hi sabko sunta hai.

Kaam par ye har us page par milta hai jo teen services se ek saath poochhta hai: `all` jab ek ke bina bhi page bekaar ho, `allSettled` jab baaki dikhaya ja sake. Doosre sawaal ko pehle ka jawab chahiye ho to ek ke baad ek hi sahi hai.

## Poora solution

[[code-tabs]]
