## Samasya

**Ground khaali hone se pehle bulaaye gaye athletes ki expected ginti dhundho.**

```text
Input   Output
4       748683267
4 4
2 3
1 1
3 1
```

Athlete 3 ko chaaron ghar bhej sakte hain, to uska chance 1/4 hai. Athlete 1 ko koi aur ghar nahi bhej sakta.

## Samasya samjho

- Bulaya gaya athlete un sabko hata deta hai jo kisi event me usse behtar nahi.
- Same scores wale do athletes ek doosre ko hata dete hain.
- Jawab fraction hai, jo prime modulo me print hota hai.

> **Note:** Hatana aage badhta hai: agar B, A ko hata sakta hai aur C, B ko, to C, A ko bhi hata sakta hai.

## Hal tak pahuncho

### Example 1: chain me teen athletes

Scores (1,1), (2,2), (3,3) lo. Sabse kamzor tabhi bulaya jaata hai jab wo baaki do se pehle chuna jaaye, chance 1/3. Beech wala tabhi jab best se pehle, chance 1/2. Best hamesha bulaya jaata hai. Sum 1 + 1/2 + 1/3 = 11/6 hai.

**Kyun ye example?** Isse dikhta hai ki har athlete ko akele socha ja sakta hai.

### Brute force

Ground par bache athletes ke har set ki expected value nikaalo. Sets 2^n hain.

### Optimal

Har athlete ka chance jodo. Chunne ko saare athletes ke ek random kram ki tarah socho jisme hate hue skip hote hain. Athlete `i` theek tab bulaya jaata hai jab wo un `d` athletes me pehla ho jo use hata sakte hain, khud milaakar: unme se koi pehle aaya to usne, ya use hatane wale zyada strong ne, `i` ko hata diya. To chance `1/d` hai. `d` ko sprint points ghatate hue jump points ke Fenwick tree se gino. Same sprint points wala poora group pehle daalo, phir poochho. Inverses pehle se bana lo.

## Code likho

Input padho, `expectedCalls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:trial-calls-until-ground-is-em-run]]

Time complexity O(n log C), C is the largest score hai aur extra space O(C) hai.

Aam galti: same sprint points wale saare athletes daalne se pehle tree se poochhna.

**Expected ginti ke liye har item ka chance jodo.**
