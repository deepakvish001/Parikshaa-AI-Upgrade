## Idea

**Naam** ko mat parkho, **jis jagah wo le jaata hai** use parkho. Bahar jaane ka raasta likhne ke kai tareeke hain: `../`, `..%2f`, poora path. Sawaal ek hi hai: sab hisaab lagne ke baad file hamare folder ke andar hai ya nahi?

## Ek-ek kadam

**1. Jagah nikaalo.** `path.resolve` har `..` ko follow karta hai aur ek saaf path deta hai. Naam `/` se shuru ho to wo `root` ko chhod deta hai aur disk ke sabse upar se chalta hai, isliye aisa naam bahar pahunchta hai aur usi test me pakda jaata hai:

```js
const file = path.resolve(root, name);
```

**2. Separator ke saath compare karo.** `root` ke aakhir me `papers` hai, aur `papers-locked` bhi unhi letters se shuru hota hai. Isliye test hai

```js
file.startsWith(root + path.sep)
```

Ab path me `papers` ke theek baad `/` hona hi chahiye.

**3. Zero byte.** Kisi file name me ye ho nahi sakta, aur Node disk dekhne se pehle hi is par error deta hai. Ise pehle mana karo, warna caller ko apne hi galat input par 500 milta hai.

**4. Phir padho, aur dekho kya hota hai.** Pehle poochhna ki file hai ya nahi, disk ko do baar dekhna hai, aur beech me file hat sakti hai. Seedha padho, aur jin errors ka matlab "wahan kuch nahi" hai unhe 404 banao: `ENOENT` (file nahi), `EISDIR` (folder), `ENOTDIR` (file ko folder maana), `ENAMETOOLONG`. Baaki har error hamari apni dikkat hai aur 500 rehti hai.

## Aam galtiyan

- **Separator ke bina `startsWith(root)`.** Saare aasaan test pass hote hain, aur locked papers khule hain.
- **`..` wala har naam mana karna.** Safe hai, par `maths..final.txt` seedhi-saadhi file hai.
- **Ek baar aur decode karna.** Express kar chuka hai. Test ke baad doosra `decodeURIComponent` `%2e%2e%2f` ko phir `../` bana deta hai, aur seedhe `%` wale naam par error deta hai.
- **Naam se `../` hatana.** Beech ka hissa katne par `....//` se `../` ban jaata hai.

Kaam par `res.sendFile(name, { root })` yahi test aapke liye karta hai, apne statuses ke saath. Agar callers folder me link bhi rakh sakte hain, to `realpath` ko compare karo. Sabse safe to id hai jise aap list me dhoondhte ho; caller se path tabhi lo jab folder khud hi list ho.

## Poora solution

[[code-tabs]]
