## Samasya

**Alag coaches ke un passenger pairs ko gino jinke berth numbers ka farq theek d hai.**

```text
Input   Output
4 2     3
1 10
2 12
1 12
3 10
```

`d = 2` par matching berths 10 aur 12 hain. 1st passenger 2nd aur 3rd se match karta hai, aur 4th bhi 2nd aur 3rd se. 1st aur 3rd ek coach me hain, to 3 pairs bachte hain.

## Samasya samjho

- Pair ek hi baar ginta hai, chahe list me pehle koi bhi ho.
- Passengers ka coach aur berth dono same ho sakte hain.
- Count yahan karib 6·10^8 tak ja sakta hai, aur bada type use safe rakhta hai.

> **Note:** `d = 0` par `v - d` aur `v + d` ek hi value hain.

## Hal tak pahuncho

### Example 1: barabar berths

`d = 0` aur passengers (1, 4), (2, 4), (1, 4) lo. Pehle ko koi nahi milta. Doosre ko coach 1 ka ek berth 4 milta hai: 1 jodo. Teesre ko pehle ke do berth 4 milte hain, jinme ek uske apne coach ka hai: 1 jodo. Jawab 2.

**Kyun ye example?** Zero farq aur repeat hota coach, yahi double count aur chhoota subtraction dikhate hain.

### Brute force

Har jodi compare karo. 50000 passengers me ye karib 1.25 billion comparisons hain.

### Optimal

Passengers ko ek ek karke lo. Ek map rakho: berth number se pehle wale passengers ki ginti, aur doosra map har coach aur berth ke liye. `v` berth wala naya passenger `v - d` aur `v + d` dekhta hai, barabar hon to ek hi baar. Wahan ke sab logon ki ginti jodta hai aur apne coach ki ghatata hai.

## Code likho

Input padho, `friendPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:berth-pairs-across-two-coaches-run]]

Time complexity O(n) expected hai aur extra space O(n) hai.

Aam galti: `d = 0` par `v - d` aur `v + d` dono dekhna, jisse jawab double ho jaata hai.

**Kisi group ko hatana ho to sab gino aur group ghata do.**
