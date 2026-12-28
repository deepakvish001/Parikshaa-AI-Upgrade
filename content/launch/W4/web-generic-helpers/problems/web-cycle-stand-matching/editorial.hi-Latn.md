## Idea

Starter me dono sides ke liye ek hi type hai, `T`. Pehli call par TypeScript use `Token` se bharta hai, phir tokens ki jagah cycles ki list dekhta hai aur tokta hai. Wo sahi hai: ye do alag cheezein hain.

Isliye function ko do types chahiye, har side ke liye ek:

```ts
export function pairUp<A, B>(
  lefts: readonly A[],
  rights: readonly B[],
  fits: (left: A, right: B) => boolean,
): Pair<A, B>[]
```

`A` aur `B` alag-alag bharte hain. `fits` unhe jodta hai: wo dono me se ek-ek leta hai, isi order me. Shape ki bhi aisi types ho sakti hain, isliye jawab ko ek naam milta hai:

```ts
export interface Pair<A, B> {
  left: A;
  right: B | undefined;
}
```

## Kadam dar kadam

**1. Jo free hai uski list rakho.** `[...rights]` ek copy hai, jo har call me nayi banti hai. Isme se hum cheezein nikaal sakte hain, aur bulane wale ki list poori rehti hai. Andar ke objects wahi hain, isliye page ab bhi pata kar leta hai ki kaunsi cycles nahi li gayi.

**2. Left side par `map` chalao.** Ek andar, ek pair bahar, usi order me. Koi nahi chhootta, Joseph bhi nahi.

**3. Pehla fit hone wala lo.**

```ts
const at = free.findIndex((right) => fits(left, right));
```

`at` agar `-1` hai to koi nahi mila, aur `right` `undefined` hai. Warna `free.splice(at, 1)[0]` ek hi baar me cycle ko free list se nikaalta hai aur hame de deta hai.

## Aam galtiyan

- **Sirf `rights.find(…)`.** Meera aur Salma dono ko `slot A2` bheja jaata hai, aur ek ko paidal ghar jaana padta hai.
- **`at` dekhe bina `splice`.** `splice(-1, 1)` aakhri wala nikaal leta hai. Joseph ka token green hai, par use black cycle mil jaati hai.
- **Use ho chuki cheezon ki list function ke bahar.** Ek baar chalta hai. Tuesday chuno, phir wapas Monday, aur har cycle li hui maani jaati hai.
- **Dono sides par `any`.** Page sahi hai, par `token.slot` bhi chal jaayega, aur bina cycle ke `right.slot` bhi.

## Poora solution

[[code-tabs]]
