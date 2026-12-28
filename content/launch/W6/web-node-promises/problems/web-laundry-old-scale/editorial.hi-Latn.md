## Idea

Promises se pehle slow function ek **callback** leta tha: "taiyaar ho jao to ise call karna". Rivaaj ye hai ki uski pehli jagah error ki hai. Bahut sa purana Node code aaj bhi aise hi chalta hai.

Callback ke andar se tum wazan `return` nahi kar sakte. Jab wo chalta hai, `weighBag` kab ka khatam ho chuka hota hai; isiliye starter ne `undefined` print kiya. Promise is doori ko jodta hai: `weighBag` promise abhi return karta hai, aur callback use baad me bharta hai.

## Callback se promise

```js
if (error) reject(error);
else resolve(kg);
```

Poora pul bas itna hai: har nateeje ke liye ek raasta. Sawaal `error` par karo, `kg` par nahi, kyunki 0 bhi sahi wazan hai.

Jin functions me callback aakhir me aata hai aur usme error pehle hota hai, unke liye Node ke paas ye taiyaar hai: `node:util` ka `promisify(weigh)` ek line me wahi `weighBag` de deta hai.

## Promise use karne ke do tareeke

`then` ke saath tum functions dete ho, har kadam ke liye ek:

```js
weighBag(bag)
  .then((kg) => console.log(`${bag}: ${kg} kg`))
  .catch((error) => console.error(`${bag}: ${error.message}`))
  .finally(switchOff);
```

`then` kaam hone ke baad chalta hai, `catch` fail hone ke baad, `finally` dono ke baad. `await` ke saath yahi teen `try`, `catch` aur `finally` hain: promise fail ho to `await` error throw karta hai. Dono tareeke sahi hain; zyada-tar logon ko `await` padhna aasan lagta hai. Exit code `catch` me set hota hai.

## Aam galtiyan

- **Callback me `throw error`.** Callback baad me chalta hai, tumhare `try` ke bahar. Error ko koi nahi pakadta, aur program ruk jaata hai jabki scale abhi on hai.
- **`weighBag` me error print karke `resolve` call karna.** Hamara desk theek dikhta hai, par kisi bhi doosre program ko lagta hai ki sab theek raha, aur use `undefined` milta hai.
- **`console.log` ke baad `switchOff()`.** Fail hone par program us line tak pahunchta hi nahi. Jo hamesha hona chahiye uski jagah `finally` hai.
- **Bina ruke `switchOff()`.** Scale jawab dene se pehle hi band ho jaata hai.

## Kaam par

Kabhi-kabhi tumhe koi purana callback function wrap karna padega. Ye ek hi baar karo, ek chhoti alag file me, aur baaki program ko sirf promise dikhe. Files, locks aur connections `finally` me band kiye jaate hain.

## Poora solution

[[code-tabs]]
