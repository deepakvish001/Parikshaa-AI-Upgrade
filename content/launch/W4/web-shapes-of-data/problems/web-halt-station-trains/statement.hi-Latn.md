Semalkhet Halt par naya board laga hai. Uske peeche ki list jaldi me type hui thi, aur board abhi se logon ko galat baatein bata raha hai. **`trains.ts` ki list theek karo aur jo train chhoot gayi hai use jodo.** Baaki files fixed hain.

Station master ka kaagaz ye hai:

| Train | Chhootne ka samay | Platform | Deri |
|---|---|---|---|
| Bhimsar Passenger | 06:40 | 1 | samay par |
| Rewal Shuttle | 07:15 | 2 | 25 minute |
| Kalsi Local | 08:05 | 3 | samay par |
| Panwari Express | 09:30 | 1 | 12 minute |
| Morna Passenger | 10:20 | 2 | 8 minute |

`Train[]` aisi list hai jisme har object ek `Train` hai. Ye type `train.ts` me hai: pehle use kholo. Field ke naam ke baad `?` ka matlab hai ki wo field chhoda ja sakta hai:

```ts
type Book = { title: string; shelf?: number };
```

- Jo train samay par hai, usme deri wala field hota hi nahi, `0` bhi nahi.
- `Train` me uske type ke fields ke alawa koi field nahi hota.
- Kaagaz ka kram waisa hi rakho.

`promise.ts` sirf ye jaanchta hai ki `trains` abhi bhi `Train[]` hai. `any`, `as` ya `@ts-` comment `trains.ts` me mat lagao.

**Example.** Rewal Shuttle par `25 min late` dikhta hai. Saare platforms ke liye aakhri line kehti hai `Trains: 5. Late: 3. Minutes lost: 45.`
