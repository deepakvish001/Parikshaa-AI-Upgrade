## Idea

Form ka shape ek hi baar likha hai, `forms.ts` me. Checkers aur problems me bhi wahi fields hain, to unhe dobara kyun likhein? Ek type doosri type ki fields par ek-ek karke chal sakti hai aur bata sakti hai ki har ek ki jagah kya rakhna hai:

```ts
export type Checkers<F> = { [K in keyof F]: (value: F[K], all: F) => string | null };
export type Problems<F> = { [K in keyof F]?: string };
```

Pehli line bolkar padho: `F` ki har key `K` ke liye ek function, jo `F[K]` leta hai, yaani usi field ki type. Isliye `name` ko `string` milta hai aur `age` ko `number | null`. Doosri line ka `?` kehta hai ki har field gayab bhi ho sakti hai.

Kal `RentalForm` me ek field jodo, aur TypeScript turant uska checker maangega.

## Kadam dar kadam

**1. Form par chalo.**

```ts
for (const key in form) {
  const problem = checkers[key](form[key], form);
```

Yahan `key`, `F` ki key hai, isliye `checkers[key]` aur `form[key]` ek doosre ke hain, aur TypeScript ye jaanta hai. Order form ka apna hai. Ye zaroori hai: page focus usi problem par rakhta hai jo use sabse pehle mili.

**2. Sirf asli problems rakho.** `null` matlab sab theek, isliye us field ki koi entry hi nahi banti.

**3. Rental ke checkers likho.** Object par `Checkers<RentalForm>` type ho to arguments par types likhne ki zaroorat nahi. `pillion` bhi hona hi chahiye: `pillion: () => null` kehta hai "maine socha tha, isme kuch galat nahi ho sakta".

**4. Helmets ke liye poora form dekho.** Doosra argument isi ke liye hai. Ek helmet theek hai, jab tak `all.pillion` true na ho.

## Aam galtiyan

- **`for (const key in checkers)`.** Types maan jaati hain, aur pehla form sahi dikhta hai. `return.ts` me checkers neeche se shuru hote hain, isliye focus aakhri field par chala jaata hai.
- **Pehli problem par ruk jaana.** Rider ek field theek karta hai, Book dabata hai aur agla error milta hai.
- **`helmets` ko akele check karna.** Do log ek helmet lekar nikal jaate hain.
- **Value ke liye `any`.** Phir bill number par `value.toFixed(0)` roka nahi jaata.

## Poora solution

[[code-tabs]]
