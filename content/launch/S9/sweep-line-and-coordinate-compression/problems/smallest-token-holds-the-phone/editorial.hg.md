## Samasya

**Har token ke liye total minute nikaalo jab wo andar ka sabse chhota token hota hai.**

```text
Input   Output
3       3 7 3
5 8
2 12
10 15
```

Pehle token 2 akela hai. Token 1 minute 5 par aata hai aur 8 tak phone rakhta hai. Phir 12 tak token 2, jab sirf token 3 bachta hai. Totals 3, 7 aur 3.

## Samasya samjho

- Courier ka token uski visit ka line number hai.
- Ek courier ko phone kai alag tukdon me mil sakta hai.
- Output me har token ka ek number hota hai, token order me.

> **Note:** Aane ka order aur token ka order alag cheezein hain, to entries ko minute se sort karo.

## Hal tak pahuncho

### Example 1: ek holder jo chala jaata hai

Token 1 ko (0, 4), token 2 ko (1, 3) aur token 3 ko (2, 7) lo. Token 1 0 se 4 tak rakhta hai. Minute 4 par token 2 ja chuka hai, to token 3 4 se 7 tak rakhta hai. Jawab 4 0 3.

**Kyun ye example?** Token 2 tab jaata hai jab phone uske paas nahi hai, to use baad me bahar phenkna padta hai.

### Brute force

Moments ke har gap ke liye token 1 se dekhte jao jab tak koi andar wala na mile. 40000 couriers par ye billions of steps le sakta hai.

### Optimal

Do padosi moments ke beech holder same rehta hai. Sorted moments par chalo. Aa chuke tokens min-heap me daalo. Jab tak top wala ja chuka ho, use pop karo. Heap me andar pada ja chuka token nuksaan nahi karta: top par aane par nikal jaayega. Gap ki lambai top ko do. Har token ek baar push aur pop hota hai.

## Code likho

Input padho, `phoneMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:smallest-token-holds-the-phone-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `while` ki jagah `if` se pop karna. Kai couriers ek ke neeche ek ja chuke ho sakte hain.

**Top use karne se pehle check karo, to heap me purane items rehne me koi dikkat nahi.**
