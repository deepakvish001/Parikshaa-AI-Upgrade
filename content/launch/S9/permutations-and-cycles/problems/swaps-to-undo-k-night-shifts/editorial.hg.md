## Samasya

**Har k ke liye gino ki shift k baar chalne ke baad parcels ko theek karne me kitne swaps lagenge.**

```text
Input         Output
6 3           4 2 0
2 3 4 1 6 5
1 2 4
```

4 aur 2 ki rings k = 1, 2 aur 4 par 2, phir 4, phir 6 chhoti rings deti hain, to swaps 4, 2 aur 0.

## Samasya samjho

- Shift har raat wahi hai.
- Har sawaal shaam wali haalat se dobara shuru hota hai.
- C rings wale arrangement ko n - C swaps chahiye.

> **Note:** k 10^12 tak hai, to use 64 bits me hi rakho.

## Hal tak pahuncho

### Example 1: chhah ki ring

6 ki ek ring aur k = 4 lo. Parcel har baar 4 jagah koodta hai: 0, 4, 2, 0. Us ring me 3 jagah hain, aur baaki 3 jagah doosri ring banati hain. To 2 rings aur 4 swaps, aur gcd(6, 4) = 2.

**Kyun ye example?** Ring na poori rehti hai na poori ghar jaati hai.

### Brute force

Shift k baar lagao aur swaps se sort karo. k 10^12 tak ho to ye kabhi khatam nahi hota.

### Optimal

Ek swap rings ki ginti theek ek se badalta hai, aur manzil me n rings hain, to jawab n minus rings ki ginti hai. L length ki ring ko k baar lagane par har parcel k jagah koodta hai. Wo L / gcd(L, k) koodon me lautta hai, to ring gcd(L, k) rings me toot jaati hai. Gino ki har length ki kitni rings hain. Alag lengths ka jod n se bada nahi, to wo lagbhag 450 se zyada nahi. Har sawaal sirf in lengths par chalta hai, jo 10000 sawaalon ke liye bhi kaafi tez hai.

## Code likho

Input padho, `swapsNeeded` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:swaps-to-undo-k-night-shifts-run]]

Time complexity O(n + q · √n · log n) hai aur extra space O(n) hai.

Aam galti: har sawaal ke liye har ring par dobara chalna.

**k-th power L ki ring ko gcd(L, k) rings me todti hai, aur barabar lengths ek saath nipatti hain.**
