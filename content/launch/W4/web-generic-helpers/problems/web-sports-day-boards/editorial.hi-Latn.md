## Idea

Function ko matlab nahi ki raider kya hai ya stall kya hai. Wo bas items aage badhata hai aur `score` se number poochhta hai. TypeScript me ye kehne ka tareeka hai: ek type jo har call par bhari jaati hai.

```ts
export function leaders<T>(items: readonly T[], score: (item: T) => number, places: number): T[]
```

Ise bolkar padho: kisi type `T` ke liye, mujhe `T` ki list do aur `T` ka score nikaalne ka tareeka do, badle me `T` ki list milegi. Pehli call me `T` `Raider` hai, doosri me `Stall`. Ye tum kahin nahi likhte: TypeScript pehle argument se padh leta hai. `unknown` ke saath list naam lekar andar gayi thi aur bina naam bahar aayi.

## Kadam dar kadam

**1. Zero wale hatao, phir sort karo.**

```ts
const ranked = items.filter((item) => score(item) > 0).sort((a, b) => score(b) - score(a));
```

`readonly T[]` par `sort` hai hi nahi, kyunki `sort` usi list ko badal deta hai. `filter` nayi list deta hai, aur use sort karna hamara haq hai. JavaScript ka sort barabar items ko unke order me rakhta hai, isliye ties pehle se sahi hain.

**2. Aakhri jagah ka score dhoondho.** `ranked[places - 1]` ho bhi sakta hai, nahi bhi. Types ye khud nahi batate, isliye poochh lo.

**3. Jo us score tak pahunche, sabko rakho.**

```ts
return last === undefined ? ranked : ranked.filter((item) => score(item) >= score(last));
```

Barabari ka poora niyam isi ek line me hai. Anita ke bhi Suraj jitne 7 hain, isliye dono aate hain.

## Aam galtiyan

- **`slice(0, places)`.** Ye barabari ko do tukdon me kaat deta hai: do barabar raiders me se ek ghar jaata hai.
- **Ulta sort, phir `reverse()`.** Scores sahi, par barabar items ki jagah badal jaati hai.
- **`any`.** `main.ts` ke errors chale jaate hain, aur jaanch bhi: `raider.pionts` bhi chal jaayega.
- **`items` ko hi sort karna.** Types rok dete hain. Aur boards ke neeche wali line bhi bigad jaati.

## Poora solution

[[code-tabs]]
