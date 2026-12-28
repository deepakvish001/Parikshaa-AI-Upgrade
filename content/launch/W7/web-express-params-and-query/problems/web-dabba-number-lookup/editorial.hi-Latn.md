## Idea

Do alag cheezein galat ho sakti hain, aur dono me poochhne wale ko alag kaam karna hai. `400` kehta hai: aapki request galat hai, dobara type karo. `404` kehta hai: request theek hai, par aisi koi cheez nahi hai. Isliye route ek ke baad ek do sawaal poochhta hai: ye number hai bhi ya nahi, aur ye kisi dabbe ka hai ya nahi?

## Ek-ek kadam

**1. Number banane se pehle text ko dekho.** Rule is baare me hai ki number likha kaise gaya, to jo likha gaya wahi check karo:

```js
/^\d+$/.test(req.params.number)
```

`\d+` matlab ek ya zyada digits. `^` aur `$` use shuru aur aakhir se baandh dete hain, taaki saath me aur kuch na ho.

**2. Ab `Number()` safe hai.** Sirf digits ho to wo chaunkata nahi, aur `Number("027")` ka jawab `27` hai.

**3. Phir dabba dhoondho.** Na mile to `404`. Dono mana karne wali lines me `return` hai, isliye har request ko ek hi jawab milta hai.

## Aam galtiyan

- **Check ke liye `isNaN(Number(text))`.** `Number` logon se zyada padh leta hai: `1e1` uske liye `10` hai aur `0x5` uske liye `5`, to ungli phisalne par asli dabba khul jaata hai. `2.5` bhi nikal jaata hai.
- **`parseInt`.** Pehle letter par ruk jaata hai aur jo mila use rakh leta hai, isliye `12a` ban jaata hai `12`.
- **`/\d+/`, bina `^` aur `$` ke.** Use kahin bhi ek digit mil jaye to kaafi hai, aur `12a` me do hain.
- **`if (!number)`.** `0` false gina jaata hai, aur theek type kiya hua number mana ho jaata hai.
- **Text se text compare karna.** `"027"` aur `"27"` alag text hain, par dabba ek hi hai.

## Poora solution

[[code-tabs]]
