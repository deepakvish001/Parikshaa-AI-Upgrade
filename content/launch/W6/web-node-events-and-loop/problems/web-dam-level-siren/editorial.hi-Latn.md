## Idea

`EventEmitter` har event ke naam ke liye functions ki ek list rakhta hai. `on` list me function jodta hai, `emit` list par chalta hai aur har ek ko call karta hai. Gauge ko nahi jaanna padta ki kaun sun raha hai, aur sunne wale ko nahi ki aur kaun sunta hai.

## Ek-ek kadam

**1. `on`: har baar.** `level` ke dono listeners usi order me call hote hain jisme jode gaye, isliye note karne wale ko keeper se pehle jodo.

**2. `once`: sirf pehli baar.** Ye listener ko list se hatata hai aur phir call karta hai. Koi flag nahi chahiye, aur har dam ki apni list hai, isliye har dam ka apna siren hai.

**3. `off`: ek ko hatao.** Ye wahi function dhoondhta hai jo tumne `on` ko diya tha. Isliye keeper ke function ka naam chahiye:

```js
const keeper = (metres) => { /* … */ };
dam.on("level", keeper);
dam.off("level", keeper);
```

Jo ab list me hai hi nahi, use hatane se koi nuksaan nahi.

**4. `emit`: abhi call karo.** Ye koi chitthi nahi jo baad me pahunche. `emit` calls ka ek seedha loop hai aur tab lautta hai jab aakhri listener laut chuka ho. Isliye har line `[` aur `]` ke beech hai, aur gate room ki line siren ke turant baad aati hai.

## Aam galtiyan

- **`off` me naya arrow.** Ek jaise text wale do arrows do alag functions hain. Kuch milta nahi, kuch hatta nahi, aur koi error bhi nahi batata.
- **`removeAllListeners("level")`.** Keeper jaata hai, aur saath me note karne wala bhi.
- **File ke upar ek flag.** Saare dams use share karte hain: pehla siren doosre dam ko chup kar deta hai.

## Poora solution

[[code-tabs]]
