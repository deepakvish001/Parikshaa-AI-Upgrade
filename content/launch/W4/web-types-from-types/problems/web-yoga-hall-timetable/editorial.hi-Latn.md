## Idea

`Thr morning` ek bilkul theek text hai, isliye kisi ne shikayat nahi ki. Page ne `Thu morning` dhoondha, kuch nahi mila, aur use free bol diya. Hume do cheezein chahiye: plan me sirf sahi naam, aur aisa plan jise ab bhi pata ho ki kis naam ke neeche kya hai.

## Kadam dar kadam

**1. Jode hue naamon ki type.**

```ts
export type SlotKey = `${Day} ${Slot}`;
```

Ye template text hai, par types ke liye. TypeScript har din ko har slot ke saath jodta hai: 7 guna 2, yaani 14 naam.

**2. Plan ko jaancho, par use bhulao mat.**

```ts
type Week = Partial<Record<SlotKey, Session | "closed">>;
export const plan = { /* … */ } satisfies Week;
```

`plan: Week` se bhi naam jaanche jaate hain, par uske baad har value bas "session, ya closed, ya kuch nahi" hai. `satisfies` `Week` se jaanchta hai aur plan ko uski apni, zyada pakki type rakhne deta hai. Isliye `plan["Sat morning"].teacher` ko koi jaanch nahi chahiye. Galat likhe dono naam ab ek ke baad ek error bankar dikhte hain.

**3. Kisi bhi slot ka poochho.** Jo key page se aati hai, uske liye chauda nazariya hi sahi hai. Wo ek line hai: `const week: Week = plan;`. Ab `week[key]` `undefined` ho sakta hai, aur TypeScript tumse poochhta hai ki tab kya.

**4. Free slots.** Dinon par chalo, aur har din me slots par. Key par type likho: `const key: SlotKey = ...`. Uske bina joda hua text bas `string` hai.

## Aam galtiyan

- **Jo class nahi wo sab free.** Tab `Mon morning` bhi mil jaata hai jabki hall band hai.
- **`0` mats ko waise hi chhodna.** `Meera, mats left: 0` logon ko bhari hui class me bhejta hai.
- **Slots bahar, days andar.** Saari mornings pehle aati hain, aur order galat hai.
- **`plan: Week`.** Naam jaanche gaye, par plan apni values bhool gaya, aur `main.ts` shikayat karta hai.
- **Key ke liye `any`.** `Thr morning` wapas aa gaya.

## Poora solution

[[code-tabs]]
