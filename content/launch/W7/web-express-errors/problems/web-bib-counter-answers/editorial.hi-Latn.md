## Idea

`giveBib` `getRunner` se poochta hai, aur `getRunner` ko pata chalta hai ki aisa runner hai hi nahi. Wo khud caller ko jawab nahi de sakta: uske paas `res` nahi hai. Isliye starter buri khabar `null`, `false` ya kisi text ke roop me wapas deta tha, aur har route ko ye sab yaad rakhna padta tha. Ek bhool gaya, aur caller ko `500` mila.

`throw` ye kaam aapke liye kar deta hai. Wo beech ke saare functions se ek saath bahar aa jaata hai. Error ke paas bas **wo hona chahiye jo jawab ko chahiye**: ek status aur ek code.

## Ek-ek kadam

**1. Status wala error.** Aapki apni class ek aam `Error` hi hai, bas do fields zyada:

```js
export class ApiError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}
```

`NotFound`, `Conflict` aur `BadRequest` sirf apni do values bharte hain. Tab code niyam jaisa padha jaata hai: `throw new NotFound(…)`.

**2. Jahan pata chale wahin throw karo.** `getRunner` id aur runner dono dekhta hai. `giveBib` aur `returnBib` sabse pehle use call karte hain, isliye har address ko ye do jawab bina ek aur line ke mil jaate hain. Routes me sirf sahi wala case bachta hai.

**3. Anjaan address.** Express ke liye ye error nahi hai, bas ek request hai jise kisi route ne nahi liya. Saare routes ke baad khada ek function use pakadta hai aur `NotFound` throw karta hai. Wahan se wo baaki errors wale raaste par hi jaata hai.

**4. Shape ek hi jagah banta hai.** Handler ek sawaal poochta hai: kya ye error hamara hai?

- **Haan:** uska status, code aur message caller ke liye hi likhe gaye the.
- **Nahi:** iski kisi ne tayyari nahi ki thi. `500`, `internal`, caller ke liye ek tay text, aur poora error log me.

**5. Badlaav sabse aakhir me.** `returnBib` me bib pehle box me wapas jaata hai, uske baad hi `bib` `null` hota hai. Box fail ho jaaye to bib ab bhi runner ke paas hai.

## Aam galtiyan

- **`error.code ?? "internal"`.** Node ke errors me bhi `code` hota hai: `ENOENT`, `EIO`. Ye poocho ki error aapka hai ya nahi, ye nahi ki usme koi field hai ya nahi.
- **Har error ke liye `message: error.message`.** Jis error ki ummeed nahi thi, uska message aapke liye likha gaya tha. Usme koi path ya data ka tukda ho sakta hai.
- **`parseInt(id)`.** Ye `7b` ko 7 padh leta hai, aur aap galat runner ka bib le lete ho. Poora text dekho.
- **`return new NotFound(…)`.** Jo error sirf return hua, wo kuch nahi rokta. Route use `200` ya `201` ke saath bhej deta hai.

Kai teams iske liye `http-errors` package use karti hain. Express khud bhi andar yahi use karta hai.

## Poora solution

[[code-tabs]]
