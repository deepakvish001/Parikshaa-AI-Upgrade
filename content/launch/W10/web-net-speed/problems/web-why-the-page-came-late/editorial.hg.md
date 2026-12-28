## Samasya

**Page load ke saath chalo aur har file ka start aur end aur khule connections ki ginti batao.**

```text
Input                   Output
5 50                    0 150
shop.example 100 1 -    150 280
shop.example 80 2 1     150 260
img.example 60 1 1      150 190
shop.example 40 1 1     280 310
shop.example 30 1 2,3   310 3
```

150 par teen files ek saath milti hain. Idle connection priority ki wajah se file 4 ko jaata hai, isliye file 2 ko 50 ka set-up dena padta hai aur wo file 5 ko rokti hai.

## Samasya samjho

- Start wo pal hai jab file ko connection milta hai, set-up se pehle.
- Do hosts kabhi ek connection share nahi karte.
- Naya kholne se pehle hamesha idle connection use hota hai.

> **Note:** Browser tools ka network tab bilkul yahi waterfall dikhata hai, waiting, connecting aur receiving ke hisson ke saath. HTTP/1.1 mein aam taur par ginti chhe hai; HTTP/2 mein kai files ek connection share karti hain.

## Hal tak pahuncho

### Example 1: saat pictures

Set-up 10, ek host par 20 ms ki saat files, koi needs nahi. Chhe 0 par start aur 30 par khatam. Saatvi 30 par idle connection par start aur 50 par khatam. Khule: 6.

**Kyun ye example?** Isme dono baatein ek saath dikhti hain: saatvi wait karti hai, par set-up nahi deti.

### Brute force

Agle end ke liye saari files aur sabse achhe start ke liye saari wait karti files dekho. Ek host par 40,000 files wait karein to ye karodon steps hain, aur har baar sort karna aur bura hai.

### Optimal

Sirf end times matter karte hain, isliye chal rahi files ka heap agla time deta hai. Pehle us time wali saari files nikaalo: connections chhodo aur unke peeche wali files ke baaki needs ki ginti ghatao. Phir jis host par kuch badla, wo apne heap se files start karta hai, priority aur number ke order mein. Har file do heaps mein ek baar aati aur ek baar jaati hai.

## Code likho

Input padho, `loadPage` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Ek millisecond ke kai ends mein se pehle ke turant baad file start kar dena. Agla end usse behtar file la sakta hai.

**Pehle wo sab khatam hone do jo abhi khatam hota hai, phir tay karo kaun jaayega.**
