## Samasya

**Mehmaanon ka aisa kram banao, har parivaar ek saath, ki kul grumble sabse kam ho.**

```text
Input   Output
3       36
1 1 3
1 2 1
2 3 6
```

Parivaar 1 ko 3 minute chahiye aur har minute 4 points badhte hain; parivaar 2 ko 3 minute aur 6 points. Parivaar 2 pehle: 18, phir 12 aur 6, kul 36.

## Samasya samjho

- Mehmaan minute 0 se grumble karta hai, design shuru hone se nahi.
- Parivaar ko toda nahi ja sakta.
- Parivaaron ka aur andar ka, dono kram azaad hain.

> **Note:** Saare mehmaanon ko t / w se sort karne par parivaar toot jaayenge, jo allowed nahi.

## Hal tak pahuncho

### Example 1: slow parivaar me ek utavla mehmaan

Parivaar 1 me mehmaan (1, 9) aur (9, 1) hain; parivaar 2 me ek (2, 6). Parivaar ke jod 10 minute aur 10 points, aur 2 minute aur 6 points hain. To parivaar 2 pehle: 12, phir 27 aur 12, kul 51.

**Kyun ye example?** Sabse utavla mehmaan parivaar 1 me hai, phir bhi parivaar 1 doosre number par jaata hai.

### Brute force

Har kram try karo aur wahi rakho jisme parivaar saath rahein. 12 mehmaanon par hi crore se zyada kram ban jaate hain.

### Optimal

Do padosi jobs lo, pehle A phir B. Unhe badalne se total tA · wB minus tB · wA se badalta hai, aur kuch nahi hilta. To A pehle tab ho jab tA / wA chhota ratio ho. Do padosi parivaar bhi aise hi hain: block B ko block A ke aage laane se B ka har member A ke time jitna pehle, aur A ka har member B ke time jitna baad me hota hai. To parivaar ek job hai jiske t aur w jude hue hain. Andar ka kram in jodon ko nahi badalta, isliye use alag se usi niyam se chuna ja sakta hai.

## Code likho

Input padho, `leastGrumble` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mehndi-families-sit-together-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: jodon ko divide karne ke bajaye members ke ratios ka average lena.

**Jo block toot nahi sakta, wo ek job hai jiska time aur weight uske sab hisson ka jod hai.**
