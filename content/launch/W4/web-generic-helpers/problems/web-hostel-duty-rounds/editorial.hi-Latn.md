## Idea

`after` kabhi resident ya floor ke andar nahi dekhta. Wo bas list me ek jagah dhoondhta hai aur bagal wala de deta hai. Isliye wo har tarah ki list par chalta hai, aur uski types ko bhi yahi kehna chahiye.

```ts
export function after<T>(list: readonly T[], now: T): T | undefined
```

`T` ek aisi type ka naam hai jo abhi pata nahi. Har call use bhar deti hai. `residents` ke saath wo `Resident` hai, `floors` ke saath `number`. Call par ye likhna nahi padta: TypeScript list se padh leta hai.

Starter me iski jagah `unknown` tha. Wo jhooth nahi hai, par bhool jaata hai: resident andar gaya, "kuch" bahar aaya, aur `main.ts` usse naam nahi padh sakta.

## Kadam dar kadam

**1. Agli jagah nikaalo.**

```ts
const next = list.indexOf(now) + 1;
```

Jo list me nahi hai uske liye `indexOf` `-1` deta hai. Ek jodo to `0`, yaani pehli jagah. Isliye Tenzin wale niyam ke liye alag line nahi chahiye.

**2. Ant par ghoom jao.**

```ts
return next < list.length ? list[next] : list[0];
```

Aakhri wale ke baad `next` list jitna bada ho jaata hai, aur hum phir shuru se chalte hain.

**3. Batao ki shayad koi na ho.** Khaali list me `list[0]` hai hi nahi, to jawab `undefined` hai. TypeScript yahan khud nahi tokta: wo maan leta hai ki `list[0]` ek `T` hai. Tum behtar jaante ho, isliye `T | undefined` likho. Ab har bulane wale ko pehle poochhna padega.

`readonly T[]` ek vaada hai ki `after` list ko sirf dekhta hai. Iske bina `main.ts` apni read-only lists de hi nahi paata.

## Aam galtiyan

- **Sirf `list[next]`.** Joseph ki baari tak sab theek. Uske baad page kehta hai ki list me koi nahi.
- **`list[next] || list[0]`.** Ground floor `0` hai, aur `||` `0` ko "kuch nahi" samajhta hai. Wahan kabhi jhaadu nahi lagega. `??` sirf `undefined` aur `null` par rukta hai, isliye wo yahan chalta hai.
- **Jo list me nahi uske liye `undefined`.** Phir bell hamesha Tenzin ke paas hi rahegi.
- **`any`.** Page chalta hai, par galat likha field bhi chal jaata hai, aur `rules.ts` ye dikha deta hai.

## Poora solution

[[code-tabs]]
