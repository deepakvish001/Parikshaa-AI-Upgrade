## Idea

Node me har file ek **module** hai: ek chhota kamra jiska apna darwaza hai. Andar bana naam andar hi rehta hai. Jab tak file `export` na kahe, `prices` kisi ko nahi dikhta, aur `import` se maange bina kisi ko nahi milta.

Isliye sawaal ye nahi ki "kahan se kaatun?", balki ye ki "kaun si cheez apni alag wajah se badalti hai?". Prices har mahine badalte hain, hisaab lagbhag kabhi nahi, aur screen ke words tab jab desk chahe. Isse teen files bani.

## Ek-ek file karke kaatna

**1. Pehle list**, kyunki use kisi ki zaroorat nahi:

```js
export const prices = { shirt: 8, trousers: 12, towel: 5, sheet: 15 };
```

**2. Phir hisaab.** `billFor` ko `prices` chahiye, isliye `bill.js` use import karega. Braces ka matlab hai "is naam wala export":

```js
import { prices } from "./prices.js";
```

**3. Desk sabse baad me.** `bill.js` ek mukhya cheez deta hai, `billFor`, apne default ke roop me, aur ek chhota helper naam se. Default export bina braces ke import hota hai, named wala braces ke andar.

Browser ke page me aksar koi tool `.js` khud jod deta hai. Node khud andaza nahi lagata: apni file ke liye use `./` chahiye, aur poora naam.

## Aam galtiyan

- **List ko `bill.js` me copy karna.** Aaj bill sahi dikhta hai. Agle mahine Salma `prices.js` badalti hai, aur bill purane prices par hi banta hai. Ek baat ek hi jagah likhi honi chahiye.
- **Print ko `bill.js` me chhod dena.** Import poori file chala deta hai. Tab jis program ko sirf jod chahiye, wo bhi ek bill print kar deta hai.
- **Dono kism ko mila dena.** `import { billFor }` us naam ka export dhoondhta hai. Default export ka naam `default` hota hai, isliye Node pehli line se pehle ruk jaata hai aur kehta hai ki ye naam nahi mila.

## Kaam par

Price, tax ka rate ya cities ki list aksar apni alag file me rehti hai. Tab use badalne wale ko ek hi line ka badlav dikhta hai, aur review karne wale ko bhi.

## Poora solution

[[code-tabs]]
