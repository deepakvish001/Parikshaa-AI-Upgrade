## Samasya

**Har yard ko uske wagons dene ke liye sabse kam loaded kilometre nikalo.**

```text
Input        Output
5 3          14
-7 1 2 4 0
1 2 5
1 3 2
2 4 1
2 5 7
```

Tracks ke neeche wale hisson me yard 4 par 4 wagons, yard 3 par 2, yard 5 par 0 aur yard 2 ke neeche 5 hain. `k = 3` par trips 2, 1, 0 aur 2 hain, aur kharcha 2 + 2 + 0 + 10 = 14.

## Samasya samjho

- `extra[i]` 0 se upar matlab wagons dene hain.
- Yard numbers se ye pata nahi chalta ki kaunsa yard kiske paas hai.
- Jawab 2^53 se kaafi upar ja sakta hai, isliye 64-bit integers lo (JavaScript me BigInt).

> **Note:** Tree me do yards ke beech ek hi raasta hai, isliye har track par wagons ki ginti tay hai.

## Hal tak pahuncho

### Example 1: shortage wali chhoti line

`k = 2`, line 1-2-3 lengths 4 aur 5, aur extra 3, 0, -3 lo. Yard 1 se dekho to track 2-3 ke neeche yard 3 hai, -3 ke saath, to length 5 ke 2 trips. Track 1-2 ke neeche bhi -3 hai: length 4 ke 2 trips. Total 18.

**Kyun ye example?** Surplus negative hai, to dikhta hai ki size matter karta hai, direction nahi.

### Brute force

Har track ke liye ek taraf chal kar surplus jodo. Lambi line par ye karib 450 million steps hain.

### Optimal

Tree ko yard 1 se root karo aur yards ki breadth-first list banao, jisme parent bachchon se pehle aata hai. List par ulta chalo. Har yard ke paas ab uski poori branch ka surplus hai, jo upar wale track se guzarega: `ceil(|s| / k)` trips. Phir `s` parent me jodo.

## Code likho

Input padho, `loadedKm` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:depot-engine-trips-balance-wag-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: signed value ko round karna, 30000 yards ki line par recursion, ya tree order ke bajaye yard number se loop chalana.

**Tree me har edge ek taraf ke jod se tay hota hai.**
