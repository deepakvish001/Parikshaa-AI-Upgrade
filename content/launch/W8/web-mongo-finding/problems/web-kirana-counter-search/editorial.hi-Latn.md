## Idea

"Isse shuru ho, letter bada ho ya chhota" `$gte` jaisi tulna nahi hai; ye ek **pattern** hai. MongoDB pattern `$regex` se leta hai. Par pattern apne aap me ek chhoti bhasha hai: usme `.` ka matlab "koi bhi letter" hai aur `(` ek group kholta hai. Imran jo type karta hai wo ye bhasha nahi, seedha text hai. Isliye andar daalne se pehle use safe banana padta hai.

## Ek-ek kadam

**1. Kuch type nahi kiya.** Khaali text har naam ke shuru me hota hai, isliye wo poori dukaan dhoondh laayega. Pehle `trim()` karo, aur wahin se laut jaao.

**2. Text ko safe banao.** Pattern me jis nishaan ka koi matlab hai, uske aage backslash lagao. Badalne wale text me `$&` ka matlab hai wahi nishaan jo abhi mila.

**3. Pattern.** `^` use naam ke shuru se baandhta hai, aur option `i` bade aur chhote letters ko barabar kar deta hai:

```js
const filter = { name: { $regex: `^${escape(text)}`, $options: "i" } };
```

**4. Ek filter, do sawaal.** `find` ke saath `sort` aur `limit` paanch naam dete hain. `distinct("brand", filter)` har brand ek baar deta hai, un sab me se jo filter par sahi baithte hain. Jinme field nahi, wo isme kuch nahi jodte, par rakha hua `null` saath aa jaata hai, isliye use nikaalo. Yahan MongoDB kisi order ka vaada nahi karta, isliye list khud sort karo.

## Aam galtiyan

- **Type kiya hua text jaisa ka taisa daalna.** `3.5` se `365 Soap` mil jaata hai, aur akela `(` toota hua pattern hai, isliye customer ko "Something broke" dikhta hai.
- **`^` bhoolna.** Tab `tea` se har wo naam milta hai jisme kahin bhi `tea` ho, `Steam iron` bhi.
- **Brands un paanch naamon se lena.** Chhatha item aise brand ka ho sakta hai jo kisi ko dikhega hi nahi.

## Poora solution

[[code-tabs]]
