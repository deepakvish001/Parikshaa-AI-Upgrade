## Idea

TypeScript naam ki pehli value padhta hai aur uska type yaad rakhta hai. `let sum = ""` likha to `sum` ab hamesha `string` hai. Kisi ne ye shabd likha nahi, phir bhi wo gina jaata hai. Isse bahut likhna bachta hai, bas pehli value sahi kism ki honi chahiye.

## Kadam dar kadam

**1. Error ke peeche-peeche jao.** `main.ts` kehta hai `Type 'string' is not assignable to type 'number'`, theek `total(bags)` ke paas. Yaani `total` text deta hai. Wo `sum` lautata hai, aur `sum` shuru hua tha `""` se. Error wahan hai jahan text pahunchta hai. Wajah wahan hai jahan se wo shuru hua.

**2. Jod ko number se shuru karo.** Text ho to `+=` 12, 9 aur 8 ko chipka kar `1298` bana deta hai. `0` ho to jodta hai:

```ts
let sum = 0;
```

**3. Ginti ke liye bhi yahi.** `"0"` zero jaisa dikhta hai, par quotes use text bana dete hain, isliye ek bhaari bag par `01` aata tha. Quotes hata do.

**4. Haan ya na ko shuru karo `false` se.** Ab error khud `weigh.ts` me aata hai, `full = "yes"` par: `full` apni pehli value se hi boolean hai, aur text ab usme nahi aata. Use `true` do:

```ts
let full = false;
if (kilos >= 40) full = true;
```

Page har ghar ke liye "The cart is full" keh raha tha, kyunki text `"no"` khaali nahi hai, isliye sach gina jaata hai.

## Aam galtiyan

- **`return Number(sum)`.** Types chup hain, par text to pehle hi chipak chuka tha. Number milta hai 1298.
- **`return Boolean(full)`.** `"yes"` aur `"no"` dono `true` ban jaate hain.
- **`let sum: any = ""`.** Ye madad ko theek wahin band kar deta hai jahan uski zaroorat hai.

## Poora solution

[[code-tabs]]
