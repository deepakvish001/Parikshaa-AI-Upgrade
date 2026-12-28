## Idea

Place aisi cheez nahi jo member ke paas akele ho. Wo usi centre ke baaki members par tiki hai. `$group` un sabko ek document me pighla deta. **Window** me har document apne padosiyon ko dekh sakta hai aur phir bhi apna alag document rehta hai: `$setWindowFields`.

## Ek-ek kadam

**1. Har centre par har member ki ek line.** Mahina rakho, phir dono fields se group karo aur litres jodo.

**2. Best pour, raaste me hi.** Group se pehle sort karo, sabse bada pehle aur pehle wala din baad wale se pehle. Tab har group ka pehla pour hi best hai:

```js
best: { $first: { day: "$day", litres: "$litres" } }
```

**3. Place.**

```js
{
  $setWindowFields: {
    partitionBy: "$_id.centre",
    sortBy: { litres: -1 },
    output: { place: { $rank: {} } },
  },
}
```

- `partitionBy` se har centre ke liye ginti phir 1 se shuru hoti hai.
- `sortBy` batata hai kya gina jaata hai: sabse zyada litres pehle. `$rank` yahan theek ek field leta hai. Hamare liye yahi sahi hai: doosri field, jaise member number, barabari tod deti.
- `$rank` barabar litres ko ek hi place deta hai aur phir jagah chhodta hai.

| litres | 11.5 | 8 | 8 | 3 |
|---|---|---|---|---|
| `$rank` | 1 | 2 | 2 | 4 |
| `$denseRank` | 1 | 2 | 2 | 3 |
| `$documentNumber` | 1 | 2 | 3 | 4 |

**4. Ab jaakar 3 tak ke places rakho**, `$match` se. Naam uske baad lao, sirf un kuch logon ke liye jo bache hain.

**5. Aakhir me sort.** Window ka `sortBy` sirf ginti ke liye hai. Jawab ke order ka wo koi vaada nahi karta.

## Ek aur sahi tareeka

Jod litres ke order me lao aur JavaScript me gino: place matlab 1 plus us centre ke utne members jinke litres **zyada** hain. Rank kya hai, ye batane ka sabse achha tareeka bhi yahi hai.

## Aam galtiyan

- **Teen members ke baad kaat dena.** Place 3 par do hon to ek ko ghar bhej diya jaata hai, aur kisko, ye sirf member number ne tay kiya.
- **`$denseRank`.** Chauthe number ke member ko bhi medal mil jaata hai.
- **`best` ke liye object ke saath `$max`.** Litres barabar hon to wo aage din ko compare karta hai, aur baad wala le leta hai.

Ek chetavni: yahan litres aadhe-aadhe me aate hain, aur aise jod bilkul sahi hote hain. 0.1 aur 0.2 ke saath do barabar jod aakhri ank me alag ho sakte hain, aur barabari gayab. Tab rank se pehle round karo.

## Poora solution

[[code-tabs]]
