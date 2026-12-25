## Samasya

**Ek khaali shelf ki madad se har parcel ko label wali shelf par laane ki sabse kam kul mehnat batao.**

```text
Input         Output
6             28
2 1 0 5 6 4
5 3 0 4 9 2
```

Galat parcels ke dono groups band rings hain, to har ek ko apne sabse halke parcel ka ek extra move chahiye: 8 + 3 aur 15 + 2.

## Samasya samjho

- Label batata hai ki parcel ko kahan jaana hai.
- Jo ek shelf number labels me nahi hai, wahi ant me khaali hona chahiye.
- Move hamesha abhi wali khaali jagah me hota hai.

> **Note:** Jawab karib 10^14 ho sakta hai, to 64 bits lo.

## Hal tak pahuncho

### Example 1: ek ring

4, 7 aur 10 wazan ke teen parcels ek ring hain aur khaali jagah kahin aur hai. 4 wale parcel ko khaali jagah me rakho. Ab ring me gap hai, to 10 aur 7 wale seedhe ghar ja sakte hain. Phir 4 wale ko khaali jagah se uski shelf par le jao. Mehnat 4 + 10 + 7 + 4 = 25.

**Kyun ye example?** Sabse halka parcel do baar uthta hai aur baaki ek baar.

### Brute force

Rack ke saare arrangements par shortest path search chalao. Ye exact hai par sirf bahut chhote n par mumkin hai.

### Optimal

Us shelf se shuru karo jo ant me khaali honi hai aur labels follow karo jab tak aaj ki khaali shelf na aaye. Ye ek raasta hai: gap me sahi parcel rakhne se naya gap banta hai, aur aise aage, to har parcel ek baar chalta hai. Baaki galat parcels band rings me hain. Ring ke andar koi ghar nahi ja sakta, kyunki har ghar bhara hai. Isliye ek parcel pehle khaali jagah par jaaye aur baad me lautega, yaani uska wazan do baar. Us ring ka sabse halka parcel chuno. Doosri ring ka halka parcel kaam nahi aata, kyunki use hatane se ye ring nahi khulti.

## Code likho

Input padho, `leastEffort` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-empty-bay-lightest-shuffle-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: raaste ke liye bhi extra move ka kharch jodna.

**Bina gap wali ring apne sabse halke item ka ek extra move leti hai.**
