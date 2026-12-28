## Idea

Card, change aur form teen nayi cheezein nahi hain. Har ek `Member` hi hai, ek taraf se dekha hua. Haath se likhoge to wo sirf us din sahi hain. Ye batao ki har ek `Member` se kaise banta hai, to wo uske saath badalte hain.

## Kadam dar kadam

**1. Teen shapes.**

```ts
export type MemberCard = Pick<Member, "name" | "flat" | "stays">;
export type Change = Partial<Omit<Member, "id">>;
export type EditForm = Required<Change>;
```

`Pick` un fields ko rakhta hai jinka naam lo, `Omit` unhe hatata hai. `Partial` har field ko chhodne deta hai, aur `Required` ye chhoot wapas le leta hai.

**2. Har field ka ek text.** `Record<keyof Change, string>` wo object hai jisme theek yahi keys hain. Vehicles ka chhoota label ab `labels` par error hai, page par `undefined` nahi.

**3. Ek field ki type.** `Member["stays"]` wahi type hai jo `Member` me is field ki hai. Galat likha `tenent` ruk jaata hai.

**4. Change ko member ke upar rakho.** Ek-ek field karke.

```ts
note: change.note ?? member.note,
```

`??` daayin taraf sirf `undefined` aur `null` par jaata hai. Isliye khaali note aur `0` vehicles maane jaate hain, aur naam ka khaali box, jise `main.ts` `undefined` bhejta hai, kuch nahi badalta. `id` sirf member se aati hai.

## Aam galtiyan

- **`{ ...member, ...change }`.** Jo hai sab copy karta hai: `undefined` bhi, aur paper ki `id` bhi. `Change` type me `id` nahi hai, par types chalte waqt kisi object se field nahi hataate.
- **`??` ki jagah `||`.** Aakhri vehicle kabhi bik nahi sakta, aur note kabhi khaali nahi ho sakta.
- **Poora member card bana dena.** TypeScript jaane deta hai, kyunki member me card ka sab kuch hai. Par phir office ka note lift ke paas latakta hai.
- **Change ke liye `any`.** Flat `102` phir andar aa jaayega.

## Poora solution

[[code-tabs]]
