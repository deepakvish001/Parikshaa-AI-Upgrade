**`trains.ts` ki list theek karo aur jo train chhoot gayi hai use jodo.** Is list se station ka board banta hai, jo abhi galat baatein dikha raha hai. Baaki files fixed hain.

Sahi data ye hai:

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
- Table ka kram waisa hi rakho.

`promise.ts` sirf ye jaanchta hai ki `trains` abhi bhi `Train[]` hai. `trains.ts` me `any`, `as` ya `@ts-` comment mat lagao.

**Example.** Rewal Shuttle par `25 min late` dikhta hai. Saare platforms ke liye aakhri line kehti hai `Trains: 5. Late: 3. Minutes lost: 45.`
