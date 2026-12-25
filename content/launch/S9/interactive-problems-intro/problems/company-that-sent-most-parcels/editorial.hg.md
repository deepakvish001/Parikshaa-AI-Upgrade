## Samasya

**Same-ya-nahi wale sawaalon se tay karo ki kya kisi ek sender ke aadhe se zyada parcels hain.**

```text
Input           Output
7               1 4
3 5 3 3 8 3 5
```

Parcels 1, 3, 4 aur 6 ka sender ek hi hai. Saat me se chaar majority hai, aur unme 1 sabse chhota hai.

## Samasya samjho

- Tumhe bas pata chalta hai ki do parcels match karte hain ya nahi, sender kaun hai ye kabhi nahi.
- "Aadhe se zyada" ka matlab `2 * count > n` hai.
- Limit har parcel par lagbhag do sawaal deti hai.

> **Note:** Aadhe se zyada zyada se zyada ek hi sender ke ho sakte hain.

## Hal tak pahuncho

### Example 1: ek candidate jo kat jaata hai

Senders, agar dikhte, `A B A A C` hote. Parcel 1 candidate hai, balance 1. Parcel 2 alag hai, balance 0. Parcel 3 muft me candidate banta hai, balance 1. Parcel 4 match karta hai, balance 2. Parcel 5 alag hai, balance 1. Ab parcel 3 ko baaki sabse verify karo.

**Kyun ye example?** Isse muft wala step dikhta hai: balance 0 par koi sawaal nahi lagta.

### Brute force

Har group ka ek parcel rakho aur har naye parcel ko sabse milao. Senders bahut hon to lagbhag `n^2 / 2` sawaal lagte hain.

### Optimal

Alag senders ke do parcels hatane se majority majority hi rehti hai, kyunki dono me se zyada se zyada ek uska tha. Isliye ek candidate aur balance rakho. Match balance badhata hai, mismatch ek jodi kaat deta hai, aur balance 0 par agla parcel aa jaata hai. Asli majority ka bachna pakka hai, par har bachne wala majority nahi hota. Isliye `n - 1` tak aur sawaal lagakar candidate ko sabse milao, matches gino aur sabse chhota number lo.

## Code likho

Input padho, `bigSender` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:company-that-sent-most-parcels-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: bache hue candidate ko bina check kiye lauta dena.

**Alag jodiyan kaatkar iklauti possible majority nikalo, phir use verify karo.**
