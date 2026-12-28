## Idea

Signed pass wapas nahi bulaya ja sakta. Server koi list nahi rakhta, isliye kaatne ke liye kuch hai hi nahi, aur copy kiya hua pass asli jitna hi accha hai. Hum itna kar sakte hain ki uski zindagi chhoti rakhein. End pass ke **andar** likha hota hai, signature ke neeche, isliye use koi aage nahi badha sakta.

## Ek-ek kadam

**1. Seconds, milliseconds nahi.** `now()` milliseconds ginta hai, jaise `Date.now()`. JWT poore seconds ginta hai:

```js
const seconds = () => Math.floor(now() / 1000);
```

Yeh bhoole to `exp` pachaas hazaar saal se bhi zyada aage chala jaata hai. Dono taraf ek hi galti ho to aapke apne tests phir bhi green reh sakte hain. Kisi aur ke program ka pehla pass aate hi galti dikh jaati hai.

**2. Dono time likho.** `iat` ("issued at") aur `exp` ("expires"), beech me das minute.

**3. Ek hi ghadi.** Hum na batayein to package computer se time poochta hai. `clockTimestamp` se wo hamari ghadi use karta hai. Jis server ki ghadi aage badhayi ja sake, use test kiya ja sakta hai: check ke liye koi das minute nahi rukta.

**4. Kaunsa error?** `verify` pehle signature dekhta hai, uske baad time. Isliye `TokenExpiredError` ka matlab hai: hamara hi hai, par late. Imaandaar app tab naya pass le aati hai. Baaki sab `invalid` hai. Jhoothe pass ko kabhi nahi bataya jaata ki wo bas late hai.

**5. End hai hi nahi.** `verify` `exp` ko tabhi check karta hai jab wo ho. Na ho to pass hamesha chalta hai. Shayad use kisi purane program ne banaya, jab end ke baare me kisi ne socha nahi tha. Isliye `exp` hai ya nahi, yeh hum khud dekhte hain.

## Aam galtiyan

- **Pehle `error instanceof JsonWebTokenError` dekhna.** `TokenExpiredError` bhi ek tarah ka `JsonWebTokenError` hai, isliye late pass bhi `invalid` ban jaata hai.
- **Safe rehne ke liye lambi zindagi dena.** Wo chor ke liye safe hai: churaya hua pass utni hi der chalta hai.
- **Faisla phone par chhodna.** Uski ghadi usi ki hai jiske haath me phone hai.

Kaam par log `expiresIn: "10m"` likhte hain aur package ko asli ghadi use karne dete hain, aksar kuch seconds ke `clockTolerance` ke saath, kyunki do servers ki ghadiyan kabhi bilkul ek jaisi nahi hotin. Asli lift yeh bhi poochti ki pass pehle use ho chuka hai ya nahi.

## Poora solution

[[code-tabs]]
