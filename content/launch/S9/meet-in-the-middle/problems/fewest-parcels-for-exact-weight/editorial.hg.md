## Samasya

**Sabse kam parcels batao jinka wazan theek `t` gram ho.**

```text
Input       Output
5 10        2
2 3 5 8 4
```

Parcel 2 aur 8 milkar 10 banate hain. Akela koi parcel 10 nahi hai, isliye jawab 2 hai.

## Samasya samjho

- Parcels sirf 34 tak hain, par wazan bahut bade hain, isliye wazan se index wali table nahi ban sakti.
- Har parcel zyada se zyada ek baar use hota hai.
- Jab wazan ban hi nahi sakta, to jawab `-1` hai.

> **Note:** Sirf ye nahi ki wazan banta hai, parcels ki ginti bhi chahiye.

## Hal tak pahuncho

### Example 1: do-do parcels ke do aadhe

Parcels 6, 1, 4, 3 aur `t = 7` lo. Pehle aadhe 6, 1 ke sets ke wazan 0, 1, 6, 7 hain. Doosre aadhe 4, 3 ke 0, 3, 4, 7 hain. Match hain: 0+7 do parcels se (4 aur 3), 7+0 do parcels se (6 aur 1). 1 ke saath 6 chahiye jo right aadhe me nahi hai. Jawab 2 hai.

**Kyun ye example?** Isse dikhta hai ki ek hi total alag alag split se aata hai, aur har match ki ginti compare karni padti hai.

### Brute force

Saare sets try karo. 34 parcels me karib 17 billion sets hote hain, jo bahut slow hai.

### Optimal

Har set pehle aadhe ka ek hissa aur doosre aadhe ka ek hissa hai. 17 parcels wale aadhe me sirf 131072 sets hain. Dono aadhon ke sets wazan ke kram me banao. Har right set ke liye left hisse ka wazan `t` minus uska wazan hona chahiye. Us wazan wale left sets me sirf sabse kam parcels wala kaam ka hai. `weight * 64 + count` ko ek number rakhne se pehle wazan, phir ginti se sort hota hai, isliye pehla match hi best hai.

## Code likho

Input padho, `fewestParcels` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fewest-parcels-for-exact-weigh-run]]

Time complexity O(2^(n/2) · n) hai aur extra space O(2^(n/2)) hai.

Aam galti: Repeat hone wale wazan ki koi bhi ginti rakh lena, ya sabse chhote total ke bajaye pehle match par ruk jaana.

**Jab wazan ki table bahut badi ho, to items ko do aadhon me baanto aur aadhon ko milao.**
