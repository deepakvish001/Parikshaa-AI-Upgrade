## Idea

Yahan do functions hain. Bahar wale ko gate bataya jaata hai, ek baar. Andar wale ko buses batayi jaati hain, baar baar. Types bhi yahi kehti hain:

```ts
export type Announce = (...routes: string[]) => string;
export function announcer(gate: string): Announce
```

Teen dots ka matlab hai "jitne bhi arguments aayein, sab ek list me". Call karne wala alag alag naam likhta hai; andar `routes` ek aam `string[]` hai, aur koi naam na ho to khaali list, `undefined` kabhi nahi.

`main.ts` me wahi dots ulta kaam karte hain: `announcers[index](...ready)` list ko kholkar alag alag arguments bana deta hai. Starter ka error yahi tha: jis list ki lambai pata nahi, wo theek ek naam lene wale function me nahi baithti.

## Kadam dar kadam

**1. Number ko bahar wale function me rakho.**

```ts
let calls = 0;
return (...routes) => {
```

`announcer` khatam hone ke baad bhi andar wala function `calls` aur `gate` ko dekh sakta hai. `announcer` ki har call naya `calls` banati hai, isliye har announcer ka apna hai. Andar wale function par types likhne ki zaroorat nahi: `Announce` se TypeScript jaanta hai ki `routes` ek `string[]` hai.

**2. Pehle "koi naam nahi" nipta lo,** aur number badhne se pehle hi laut jao.

**3. Naam jodo.** Aakhri wala alag khada hai; baaki me commas lagte hain.

```ts
const last = routes[routes.length - 1];
const before = routes.slice(0, -1).join(", ");
```

Ek hi naam ho to `before` khaali hai, aur tab akela `last` hi jawab hai.

## Aam galtiyan

- **`calls` file me sabse upar.** Saare gates ek hi number baantte hain, aur nayi shift purane number se aage chalti hai.
- **Khaali case se pehle 1 jodna.** Shaant pal bhi ek number kha jaata hai: call 1 ke baad call 3 aata hai.
- **Hamesha `and` likhna.** Ek bus ` and Gokak` ban jaati hai.
- **`...routes: any[]`.** Page chalta hai, par `announce(["Pune", "Satara"])` bhi nikal jaata hai: ek hi argument jo poori list hai.

## Poora solution

[[code-tabs]]
