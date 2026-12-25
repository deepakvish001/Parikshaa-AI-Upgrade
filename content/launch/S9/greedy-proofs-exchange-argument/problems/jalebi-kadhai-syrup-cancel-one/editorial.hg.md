## Samasya

**Ek order cancel karo taaki do step wala kaam sabse jaldi khatam ho.**

```text
Input   Output
4       10 1
3 6
5 2
1 2
2 2
```

Order 1 ke bina talne me 1, 2 aur 5 minute lagte hain, talna 8 par aur aakhri chashni 10 par khatam.

## Samasya samjho

- Har order pehle talta hai, phir chashni me doobta hai.
- Har bartan me ek time par ek order.
- Jawab ek minute aur ek order number hai.

> **Note:** Time 10^9 tak hain, to totals ke liye 64-bit integers lo.

## Hal tak pahuncho

### Example 1: har jagah ki value

Kram (2, 5), (4, 4), (6, 1) lo. Values 2 + 10 = 12, 6 + 5 = 11 aur 12 + 1 = 13 hain, to kaam 13 par khatam. (6, 1) ke bina pehli do values 1 ghatti hain, aur kaam 11 par khatam.

**Kyun ye example?** Isse dikhta hai ki baad wala order hatane par pehle ki values uske soak se ghatti hain.

### Brute force

Har order cancel karke baaki ke saare kram aazmao. Ye factorial hai.

### Optimal

Do bartanon ke liye `fry ≤ soak` wale orders pehle badhte `fry` se, phir baaki ghatte `soak` se; padosi swap karne se dikhta hai ki koi aur kram behtar nahi. Kisi kram me jagah k ki value hai k tak ka talna plus k se aage ki chashni. Finish sabse badi value hai. Rule sirf do orders compare karta hai, to ek order hatane ke baad bhi laagu hai. Jagah k hatane par pehle ki har value uske `soak` se aur baad ki har value uske `fry` se ghatti hai. To suffix maximum aur chalta prefix maximum rakho.

## Code likho

Input padho, `bestCancel` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:jalebi-kadhai-syrup-cancel-one-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sabse lamba order cancel karna.

**Jab hatane par sorted kram wahi rahe, to prefix aur suffix baaki kaam kar dete hain.**
