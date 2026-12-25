## Samasya

**T length ki shift ka wo start chuno jo sabse zyada donor-minutes de.**

```text
Input   Output
2 7     5
0 3
5 9
```

Donors 0 se 3 aur 5 se 9, aur T barabar 7 ho, to shift 0 se 7 ko 3 aur 2 milte hain, yaani 5.

## Samasya samjho

- Donor sirf stay aur shift ka common hissa jodta hai.
- Start minutes 0 se poore numbers hain.
- Total 32 bits se bada ho sakta hai.

> **Note:** Sirf donor ke aane par shift shuru karke dekhna kaafi nahi.

## Hal tak pahuncho

### Example 1: do saath jaate hain

Donors 0 se 4, 5 se 10, 8 se 10 aur T barabar 8 lo. Start 0 deta hai 4 + 3 = 7, start 5 deta hai 5 + 2 = 7, aur start 2 deta hai 9. Start 2 par shift theek minute 10 par khatam hoti hai.

**Kyun ye example?** Sabse achha start kisi end time se aata hai, kisi arrival se nahi.

### Brute force

Har start minute try karke saare donors jodo. Minutes ek billion tak hain, to ye khatam nahi hoga.

### Optimal

Ek donor ka hissa start `s` ke function ki tarah `l - T` se slope 1 par badhta hai, `r - T` par badhna band karta hai, `l` par girna shuru karta hai aur `r` se phir flat hai. Total aise shapes ka sum hai, yaani ek tooti line. Uska maximum kisi mod par hai. In chaar points par slope changes +1, −1, −1, +1 rakho, sort karo aur chalo. Do mods ke beech value me slope guna distance jodo.

## Code likho

Input padho, `bestShift` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:doctor-shift-with-most-donor-m-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf `s = l` try karna. Sabse achhi shift kisi ke jaane par khatam bhi ho sakti hai.

**Saadi mudi lines ke sum ka maximum unke mods sweep karke milta hai.**
