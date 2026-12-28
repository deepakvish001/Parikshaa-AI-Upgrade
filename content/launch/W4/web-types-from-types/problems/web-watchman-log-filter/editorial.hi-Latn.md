## Idea

`Entry` ek union hai: chaar shapes me se ek, `kind` se pehchani jaane wali. Union ke har member se ek sawaal poochhkar hum use rakh ya hata sakte hain. Isliye filter ko shapes ki apni list nahi chahiye. Wo `Entry` se poochhta hai.

## Kadam dar kadam

**1. Jo kinds chune ja sakte hain.**

```ts
export type FilterKind = Exclude<Entry["kind"], "note">;
```

`Entry["kind"]` chaaron naam hain. `Exclude` unhe hatata hai jo `"note"` me baithte hain. `data.ts` me kisi kind ka naam badlo, aur `kinds` ka purana naam turant error ban jaata hai.

**2. Kind shape tay karta hai.** `Extract` iska ulta hai: jo members baithte hain unhe rakhta hai.

```ts
export function ofKind<K extends FilterKind>(entries: readonly Entry[], kind: K): Extract<Entry, { kind: K }>[]
```

`"vehicle"` wali call me `K` bas wahi text hai. Is `kind` wala `Entry` ka ek hi member hai, `Vehicle`, isliye vehicles ki list wapas aati hai.

**3. Batao ki haan ka matlab kya hai.** `entry.kind === kind` aisi value se milaata hai jo TypeScript ko abhi pata nahi, isliye wo khud narrow nahi kar sakta. `entry is …` use batata hai. Dhyaan rahe: wo tumhari baat maan leta hai, sahi ho ya galat.

**4. Gate jo pakka hai.** `Vehicle["gate"]` number, `null` ya `undefined` hai. `NonNullable` aakhri do ko hata deta hai.

```ts
export type GatedVehicle = Vehicle & { gate: NonNullable<Vehicle["gate"]> };
```

Jaanch is type se milni chahiye: na `undefined`, na `null`.

## Aam galtiyan

- **Gate ko true ya false ki tarah jaanchna.** `0` false hai, aur mandir ke paas wala chhota gate gayab.
- **Sirf `undefined` ki jaanch.** Build ho jaata hai, kyunki `is` ki baat maan li jaati hai, aur page `gate null` chhaapta hai.
- **Kinds me notes.** Akele `Entry["kind"]` me `note` ab bhi hai.
- **Filter se `any[]` wapas.** Tab visitor se bhi plate maangi ja sakti hai.

## Poora solution

[[code-tabs]]
