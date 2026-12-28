## Idea

Yahan do sawaal milte hain. **Kya hona hi chahiye, chahe kuch bhi ho?** Wo `finally` me jaata hai. **Error kisi tak na pahunche to?** Tab program ko khud nahi pata ki wo kis haal me hai: wo wajah likhta hai aur khatam ho jaata hai.

## Ek-ek kadam

**1. Kholna bahar, kaam andar.** `try` `openGate` ke baad shuru hota hai. Kholna hi fail ho jaaye to band karne ko koi gate nahi, aur error apne aap caller tak jaata hai.

**2. Band `finally` kare.** Ye `return` ke baad bhi chalta hai aur `throw` ke baad bhi. Iske khatam hone par jawab ya error bina badle aage jaata hai. Isliye `catch` nahi chahiye: `inspect` tooti rassi theek nahi kar sakta, caller ko pata chalna chahiye.

**3. Intezaar `try` ke andar.**

```js
return await work(gate);
```

Is `await` ke bina function ek aisa promise de deta hai jo abhi kaam kar raha hai, `finally` turant chalta hai, aur gate kaam ke beech me band ho jaata hai.

**4. Aakhri shabd.** Jo error kisi ne nahi pakda, uske liye Node `uncaughtException` ke listeners ko call karta hai. Jis rejected promise ko kisi ne nahi pakda, wo bhi aisa hi error ban jaata hai, isliye ek listener kaafi hai.

**5. Likho, phir niklo.** `appendFileSync` tabhi lautta hai jab line file me aa chuki ho. Phir `process.exit(1)` sab kuch turant rokta hai aur shell ko, ya program ko dobara chalane wale ko, batata hai ki kaam fail hua.

## Aam galtiyan

- **Kaam ke agli line par band karna.** Error us line ke upar se kood jaata hai.
- **Callback ya promise se likhna, phir `process.exit`.** Likhne se pehle hi program ja chuka hota hai.
- **Log karke jeete rehna.** Koi kaam aadha hua hai, kaunsa aadha, kisi ko nahi pata. Nayi shuruaat zyada safe hai.

## Poora solution

[[code-tabs]]
