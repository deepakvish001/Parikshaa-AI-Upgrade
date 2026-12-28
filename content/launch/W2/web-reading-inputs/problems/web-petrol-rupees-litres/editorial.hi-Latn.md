## Idea

Fields do hain, par sach ek hi me hai: jisme insaan ne sabse aakhir me type kiya. Doosri usi se nikaali jaati hai. Isliye page ko ek baat yaad rakhni hai, **kis field me type hua**, aur ek function chahiye jo doosri ko bhare.

## Kadam-kadam

**1. Field yaad rakho.** Variable me sirf number ya text nahi, ek element bhi rakha ja sakta hai:

```js
let typed = rupees;
field.addEventListener("input", () => {
  typed = field;
  update();
});
```

**2. Doosri nikaalo.** `update` pata karta hai ki doosri field kaun si hai, number aur daam padhta hai, aur divide ya multiply karta hai:

```js
const result = typed === rupees ? amount / perLitre : amount * perLitre;
other.value = result.toFixed(2);
```

`toFixed(2)` round karta hai aur aisa text deta hai jisme dot ke baad poore do digits hon, isliye 925 ban jaata hai `925.00`.

**3. Number na ho to ruk jao.** `Number("")` 0 hai, aur `Number("abc")` `NaN` hai, yaani "number nahi". `NaN` ke saath har comparison false hota hai, isliye `!(amount > 0)` dono ko pakad leta hai, aur negative numbers ko bhi.

**4. Naya fuel.** Select usi `update` ko bulata hai. Kuch naya poochhna nahi hai: `typed` ab bhi batata hai ki kaun sa number rehna chahiye.

Kya dono fields ek doosre ko hamesha bulate rahenge? Nahi. `input` event tab aata hai jab **insaan** field badalta hai. Script `value` set kare to koi event nahi aata.

## Aam galtiyan

- **Hamesha rupaye bachana.** Sahi lagta hai, jab tak koi 10 litre maang kar fuel na badle. Use ab bhi 10 litre hi chahiye.
- **Ye dekhna ki focus kahan hai.** Koi field me jaakar bina type kiye nikal sakta hai. Wo naya order nahi hai.
- **Type wali field ko sajaana.** Pehle `5` ke baad hi usme `5.00` aa jaayega, aur agli key uske peeche lagegi.
- **Khaali ki jaanch na karna.** Doosri field `0.00` ya `NaN` dikhati hai.

## Poora solution

[[code-tabs]]
