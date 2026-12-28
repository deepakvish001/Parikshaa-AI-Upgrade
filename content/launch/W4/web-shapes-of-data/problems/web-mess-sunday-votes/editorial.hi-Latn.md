## Idea

`Record` do tarah ka hota hai. `Record<Sweet, number>` me keys ki list pakki hai, isliye compiler unhe tumhare liye gin leta hai. `Record<string, number>` koi bhi key le leta hai, isliye wo nahi jaan sakta ki kaunsi sach me maujood hai. Ye doosra hissa tumhara kaam hai.

## Kadam dar kadam

**1. Chhoota hua meetha.** `Property 'halwa' is missing in type '{ kheer: number; jalebi: number; }'` usi shabd ka naam leta hai jo reh gaya. `halwa: 16` jodo. Kal mess chautha meetha banaye to ye list phir laal ho jaayegi.

**2. Koi bhi dish key ho sakti hai.** `Counts` me jagah sirf `chole` aur `rajma` ki thi. Slips par kya likha aayega, ye aaj koi nahi jaanta:

```ts
type Counts = Record<string, number>;
```

`{ [dish: string]: number }` ka matlab bhi yahi hai, bas key ko ek naam mil jaata hai.

**3. Pehla vote.** Laal lines chali gayin, par page ab bhi `NaN` kehta hai. Type kehta hai `number`, par nayi dish ke liye object me kuch hai hi nahi, aur `undefined + 1` hota hai `NaN`. 0 se shuru karo:

```ts
counts[dish] = (counts[dish] ?? 0) + 1;
```

**4. Har dish ki ek hi key.** `trim()` aur `toLowerCase()` milkar ` Rajma` aur `RAJMA` ko ek key bana dete hain. Iske baad jo slip khaali ho, use chhod do.

**5. Winner.** Ab tak ki best dish yaad rakho, aur use tabhi badlo jab kisi aur ke votes zyada hon. Object apni dishes usi order me deta hai jisme wo aayi thin, isliye `>` ke saath barabari me pehli wali tikti hai.

## Aam galtiyan

- **`>=` likhna, `>` ki jagah.** Doosre hafte `kadhi` aur `chole` dono ke 2 votes hain, aur baad wali jeet jaati.
- **`counts` ko function ke bahar rakhna.** Tab doosri ginti purane votes se shuru hoti hai.
- **`as Record<Sweet, number>`.** Tum us daam ka vaada karte ho jo hai hi nahi, aur page `₹undefined` chhapta hai.

## Poora solution

[[code-tabs]]
