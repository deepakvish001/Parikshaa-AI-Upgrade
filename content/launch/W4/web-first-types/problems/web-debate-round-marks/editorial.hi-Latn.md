## Idea

`number[]` list ke har item ka vaada hai, sirf poori list ka nahi. Numbers ke beech ek text aaya to vaada toota, aur TypeScript theek usi item par ungli rakhta hai. Brackets bhi shabd jitne hi zaroori hain: `string` ek naam hai, `string[]` naamon ki list hai.

## Kadam dar kadam

**1. Item par khada error padho.** `Type 'string' is not assignable to type 'number'` `"7"` ke neeche hai. Type sahi hai aur value galat, isliye value badlo:

```ts
export const opening: number[] = [8, 6, 7, 9];
```

Ab dekho ki `1479` kahan se aaya. 8 aur 6 se 14 bana. Phir `+` ko text mila aur usne chipka diya: `147`, phir `1479`.

**2. Call par khada error padho.** `Argument of type 'string[]' is not assignable to parameter of type 'string'` `main.ts` me hai, jahan list di ja rahi hai. Wo file sahi hai. Wajah tumhare function ka type hai:

```ts
export function lineUp(names: string[]): string {
```

**3. Use list ki tarah istemal karo.** Ab editor wahi cheezein dikhata hai jo list me hoti hain, jaise `length` aur `join`:

```ts
if (names.length === 0) return "No speakers yet";
return `Speakers: ${names.join(", ")}`;
```

Khaali list bhi poori tarah `string[]` hai. Uske baare me koi type nahi chetaata, isliye ye test tumhe khud likhna hai.

## Aam galtiyan

- **List ko seedha text me daal dena.** JavaScript use khud text bana deta hai, commas ke saath aur bina space ke.
- **Khaali list ke liye `if (!names)`.** JavaScript me khaali list bhi true ginti hai. Uski `length` poochho.
- **Galat mark ko hata dena.** Error chala jaata hai, aur Meenal ka mark bhi. Item ko theek karo, mitao mat.
- **`any`.** Wo list, text aur sab kuch le leta hai, isliye agla bhatka hua `"7"` chupchaap nikal jaayega.

## Poora solution

[[code-tabs]]
