## Idea

Yahan do cheezein gayab ho sakti hain, ek doosri ke andar: pack, aur usme GB ka number. `?.` tabhi andar jaata hai jab andar jaane ko kuch ho. `??` doosri value tabhi deta hai jab pehli gayab ho. Dono milkar ek line me aa jaate hain.

## Kadam dar kadam

**1. Error padho.** `'member.pack' is possibly 'undefined'` Ammachi ki baat hai: unke liye koi pack nahi likha, to `member.pack.gbLeft` poore page ko rok deta. Doosri kami, Dadaji ka `gbLeft?`, koi error nahi deti, kyunki template kuch bhi chhaap deta hai, `undefined` bhi. Wo tumhe types me khud dekhni hai.

**2. Sambhal kar andar jaao.** `member.pack?.gbLeft` number deta hai, ya `undefined` jab pack na ho. Uska type `number | undefined` hai, aur wo dono kamiyan ek saath sambhaalta hai.

**3. Batao ki khaali jagah me kya aayega.**

```ts
const gb = member.pack?.gbLeft ?? "not known";
```

`??` left side ko dekhkar ek hi baat poochhta hai: kya ye `null` ya `undefined` hai? Nahi, to left side rehta hai, aur `0` bhi rehta hai.

**4. Days ke liye bhi wahi.** Pack me `daysLeft` hamesha hota hai, par pack khud shayad na ho.

## Aam galtiyan

- **`??` ki jagah `||`.** `||` har us value ko chhod deta hai jo false gini jaati hai, yaani `0` ko bhi. Leena ka saara data khatam hai, aur uska card kehta hai `not known`: jise recharge chahiye wahi chhup gayi.
- **Sirf pack ke baare me poochhna.** `if (!member.pack)` ke baad pack pakka hai, par Dadaji ke pack me GB ka number nahi hai, aur card `undefined` kehta hai.
- **`?? 0`.** Ab gayab number khaali pack jaisa dikhta hai. "Hume pata nahi" aur "kuch nahi bacha" do alag baatein hain.
- **`(member.pack ?? {}) as Pack`.** Ab type vaada karta hai ki `daysLeft` hai jabki wo nahi hai, aur TypeScript maan leta hai.

## Poora solution

[[code-tabs]]
