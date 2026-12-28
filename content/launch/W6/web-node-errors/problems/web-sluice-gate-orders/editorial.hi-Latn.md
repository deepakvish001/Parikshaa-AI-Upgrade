## Idea

Errors do tarah ke hote hain. **Expected failure** kaam ka hissa hai: locked gate, galat password. Program jaanta hai ki kya kehna hai, aur aage badhta hai. **Bug** wo hai jo kisi ne socha nahi tha: bina panels ka gate, file jo likhi na ja sake. Program ko pata nahi ki wo kis haal me hai, isliye imaandari isi me hai ki wo saaf bata kar ruk jaaye.

Ek hi `catch` ko dono milte hain. Tumhari apni class se wo dono me farak kar pata hai.

## Ek-ek kadam

**1. Class.** `super(message)` se `Error` apna hissa karta hai, message aur stack. Phir `name` jodo, jo log me print hota hai, aur `code`, jise programs compare karte hain. Message ke shabd baad me badle ja sakte hain aur kisi ka kuch nahi tootta.

**2. Karne se pehle mana karo.** `giveOrder` gate, lock aur opening dekhta hai, aur `turnGate` ko sirf end me bulata hai. Tab mana kiye order ne kuch badla nahi hota.

**3. Faisla loop me.** `try` `for` ke andar hai, isliye inkaar ek order khatam karta hai, poora din nahi:

```js
if (!(error instanceof GateError)) throw error;
```

Yahan `throw error` wahi error aage bhejta hai, uske apne naam aur stack ke saath.

## Aam galtiyan

- **Sab kuch pakad lena.** `refused undefined: Cannot read properties of undefined` inkaar jaisa dikhta hai, aur bug mahino zinda rah sakta hai.
- **`if (error.code)` poochhna.** File ke errors me bhi code hota hai, jaise `ENOENT`. Class poochho.
- **`this.name` bhoolna.** Tab log sirf `Error` kehta hai.
- **Messages compare karna.** Ek shabd badla, aur `catch` apne hi error ko nahi pehchaanta.

## Poora solution

[[code-tabs]]
