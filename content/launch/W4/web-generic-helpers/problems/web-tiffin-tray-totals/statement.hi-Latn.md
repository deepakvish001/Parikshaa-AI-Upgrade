Form, kitchen screen aur bill, teeno ek hi tiffin order dikhate hain. Ek object use sambhalta hai aur sabko batata hai. **`store.ts` me `createStore` likho.** Baaki files fixed hain.

`createStore(start)` teen functions wala object deta hai:

- `read()` abhi ki state deta hai, shuru me start wali value.
- `change(patch)` `patch` ke fields set karta hai aur baaki waise hi rakhta hai. Kisi field ki value alag na ho, to kisi ko nahi bataya jaata. `start` object khud kabhi nahi badalta.
- `listen(listener)`: ab se har badlaav ke baad `listener` ko nayi state ke saath bulaya jaata hai. Badle me ek function milta hai jo ise rok deta hai.

Koi listener **khud ko tab rok sakta hai jab baakiyon ko bataya ja raha ho**: koi doosra chhootna nahi chahiye. Koi listener **khud `change` bhi bula sakta hai**: har listener ko jo aakhri state batayi jaaye, wo final wali ho.

**Types sahi baithne chahiye.** State ka type `start` se aata hai. `patch` ka type `Partial<…>` hai: wahi fields, par har ek chhoda ja sakta hai. `rules.ts` me aisi calls hain jinhe rokna zaroori hai, har ek `@ts-expect-error` ke neeche; tumhare types kisi ko jaane dein, to wo comment khud error ban jaata hai, aur Submit fail hota hai. `store.ts` me `any` ya `as` mat lagao.

**Example.** Shuru me `Usual tray` kuch nahi badalta: `Told 0 times`. `6` rotis par bill `₹120` aur `Told 1 times` kehta hai. Saath me `4` tiffins bhi, to ek listener delivery free kar deta hai: `₹360`.
