## Samasya

**Kushti ki ginti se champion ki haar nikaalo, ya batao ki ye ginti namumkin hai.**

```text
Input    Output
3        1
4 2 7    0
4 2 6    -1
5 3 20
```

4 pehelwan aur 2 life me bahar hue teen log kul 6 kushti haare. 7 wale register me champion ke liye 1 haar bachti hai.

## Samasya samjho

- Har kushti me theek ek haarne wala hota hai.
- Bahar hue pehelwan ki theek `k` haar hain, zyada kabhi nahi, kyunki wo aur ladta hi nahi.
- Champion abhi andar hai, to uski haar `k` se kam hai.

> **Note:** Jodiyan kisi bhi kram me ban sakti hain, par jawab us kram par bilkul nirbhar nahi karta.

## Hal tak pahuncho

### Example 1: do life, teen pehelwan

3 pehelwan aur 2 life lo. Do ko bahar jaana hi hai, to 4 haar wahan se aati hain. Champion ki 0 ya 1 haar ho sakti hai. To tournament me 4 ya 5 kushti hoti hain, aur 3 ya 6 wala register galat hai.

**Kyun ye example?** Isse possible registers ki range ke dono sire dikhte hain.

### Brute force

Jodiyan aur winners chunne ke saare tareeke try karo. Tareeke itni tezi se badhte hain ki sirf bahut chhote case khatam hote hain, jabki `n` 10^9 tak ho sakta hai.

### Optimal

Kushti ki jagah haar gino. Har kushti theek ek haar jodti hai. To `m` bahar hue logon ki haar `(n - 1) * k` aur champion ki haar `c` ka jod hai. Phir `c = m - (n - 1) * k`. Tournament sach me tabhi ho sakta hai jab `0 ≤ c < k` ho; aisa har `c` khel kar banaya ja sakta hai. Product 10^18 tak ja sakta hai, to 64-bit number lo.

## Code likho

Input padho, `championLosses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:wrestling-bout-count-champion-run]]

Time complexity O(1) a register hai aur extra space O(1) hai.

Aam galti: `c = k` ko bhi maan lena, ya product ko 32-bit number me rakhna.

**Jab har match ek haar deta hai, to haar gino.**
