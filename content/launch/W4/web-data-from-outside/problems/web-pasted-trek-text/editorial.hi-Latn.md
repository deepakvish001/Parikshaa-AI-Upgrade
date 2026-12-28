## Idea

Types us code ke baare me hain jo tumne likha. Jo text kisi ne abhi paste kiya, uske baare me unhe kuch nahi pata. `JSON.parse` ye baat sabse bure tareeke se maanta hai: wo `any` deta hai, aur `any` har jagah fit hota hai, isliye `trek: JSON.parse(text)` par koi error nahi aata. Bug page par dikhta hai, jahan `"7.5" + "7.5"` se `7.57.5` banta hai.

## Kadam dar kadam

**1. Compiler se sawaal karwao.** Value ko `unknown` kaho. `unknown` me sab kuch ja sakta hai, par jab tak tum dekh na lo, uske saath kuch nahi kar sakte.

```ts
const data: unknown = JSON.parse(text);
return { ok: true, trek: data }; // now an error
```

**2. Sahi kram me dekho.** Pehle `typeof value === "object"`. Ye `null` ke liye bhi sach hai, isliye uske baad `null` ka sawaal. Phir `"km" in value` TypeScript ko batata hai ki field hai, aur `typeof value.km === "number"` batata hai ki usme kya hai. List bhi object hoti hai, par usme `place` nahi hota, isliye wo apne aap bahar ho jaati hai.

**3. Jawab ko type do.** Jis function ka return type `value is Trek` hai, wo haan ya na kehta hai, aur haan ke baad compiler value ko `Trek` maanta hai.

**4. Value ya wajah return karo.** Toote text par `JSON.parse` error ke saath rukta hai. Use wahin paas me pakdo. `Reading` ki do shapes hain, isliye jise wo milta hai use pehle `ok` poochhna hi padta hai, aur wo kharab case bhool nahi sakta.

**5. Ek jagah bharo, doosri khaali karo.** `showReading` ki dono branch dono jagah set karti hain. Tab na purana card bachta hai, na purani wajah.

## Aam galtiyan

- **Sirf ye poochhna ki fields hain ya nahi.** `"km" in value` `"7.5"` ke liye bhi sach hai.
- **`data as Trek`.** Ye build ho jaata hai, aur `{}` ka card `undefined` kehta hai. Tumne compiler ko aisi baat batayi jo kisi ne jaanchi nahi.
- **0 se zyada seats maangna.** Bhara hua trek bhi trek hai.
- **Wajah ko kabhi khaali na karna.** Pehla kharab text theek lagta hai. Uske baad wala achha text dono dikhata hai.

## Poora solution

[[code-tabs]]
