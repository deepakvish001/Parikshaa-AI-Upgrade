## Idea

Peeche jaana text, board ya number, sabke liye ek jaisa hai: class sirf values rakhti hai, unke andar kabhi nahi jhaankti. Isliye type ek parameter ban jaata hai, `T`. Idea ka doosra hissa: ek list rakho aur usme ek jagah. Har jawab us jagah se aata hai, is baat se kabhi nahi ki value kaisi dikhti hai.

## Kadam dar kadam

**1. Error padho.** `main.ts` me: `Type 'Steps' is not assignable to type 'Trail<Board>'`. Page ko boards ka trail chahiye, aur is class me `now` ek `string` hai. Uske paas hi `Expected 0 type arguments, but got 1`: page `new Steps<Board>(…)` likhta hai, par class koi type leti hi nahi.

**2. Class ko kholo.**

```ts
export class Steps<T> implements Trail<T> {
  private readonly values: T[];
  private at = 0;
```

`implements` class me kuch jodta nahi. Wo compiler se milaan karwata hai: `forward` chhod do, to error theek class par uska naam leta hai.

**3. Getters jagah ko padhte hain.**

```ts
get canBack(): boolean {
  return this.at > 0;
}
```

`back()` aur `forward()` sirf `at` ko hilaate hain. Raaste me koi value khoti nahi, isliye tum aage-peeche chal sakte ho.

**4. `put`, isi kram me.** Wahi value hai? To laut jao. Aage ka sab kaato. Jodo. Zyada ho gayin? Sabse purani hatao. Aakhri par khade ho jao.

**5. `same`.** Ek jaise numbers wale do arrays phir bhi do alag objects hain, isliye `Object.is` na kehta hai. Boards ko kaise milana hai ye page jaanta hai, aur wo function andar de deta hai.

## Aam galtiyan

- **`pop()` ke baad `if (!value) return`.** Bina naam ka design `undefined` hai, aur Back wahin ruk jaata hai. Ye poochho ki kitni hain, ye nahi ki value kya hai.
- **Aage ka bacha rehna.** Naye step ke baad Forward kisi purane design me kood jaata hai.
- **`keep` ko `now` ke bina ginna.** Ek value zyada reh jaati hai.
- **`T` ki jagah `any`.** Wo sab kuch le leta hai, aur galat value kisi ko nahi dikhti.

## Poora solution

[[code-tabs]]
