## Idea

`number | string` ka matlab: value in dono me se ek hai, aur tumhe pata nahi kaunsi. Uske saath wahi kar sakte ho jo dono par chalta hai. Template me dono aa jaate hain. Aadha sirf number ka hota hai. Isliye pehle poochho ki haath me kya hai, phir use karo.

## Kadam dar kadam

**1. Error padho.** `The left-hand side of an arithmetic operation must be of type 'any', 'number', 'bigint' or an enum type` ki ungli `price / 2` par hai. Lamba hai, par ek hi baat kehta hai: `price` text ho sakta hai. Mango ke liye page ne sach me `₹NaN` chhaapa tha.

**2. `typeof` se poochho.** Wo har text ke liye `"string"` shabd deta hai aur har number ke liye `"number"`.

```ts
if (typeof price === "string") return price;
```

Us `if` ke andar TypeScript jaanta hai ki `price` ek `string` hai, isliye use function ke text ki tarah return kar sakte ho.

**3. Baaki seedha likho.** Saare texts function se nikal chuke. Us line ke neeche `price` sirf `number` ho sakta hai, aur `price / 2` par ab error nahi hai. Dono jagah `price` par mouse le jaao: type alag dikhega. Zero ke liye alag line nahi chahiye, kyunki `0` ka aadha `0` hai.

## Aam galtiyan

- **`Number(price)` aur `NaN` ka test.** Ye poochhta hai "kya ye number jaisa dikhta hai?", jo doosra sawaal hai. Phone number `"5550142"` waisa dikhta hai aur us par rupaye ka nishaan lag jaata hai.
- **`if (!price)`.** Ye number `0` par bhi true hai, to free kele "ask at the cart" ban jaate hain.
- **`price as number`.** Isse koi value nahi badalti. Ye bas compiler ko chup karata hai, aur board par `₹NaN` wahi rehta hai.
- **`price: any`.** Page aaj chalta hai, par kal is function me koi galti batayi nahi jaayegi.

## Poora solution

[[code-tabs]]
