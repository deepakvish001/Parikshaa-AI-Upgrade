## Idea

Environment sirf text jaanta hai. Agar har file zaroorat padne par `process.env` padhe, to har file ko yaad rakhna padega ki `"false"` ek text hai jo true gina jaata hai, ki `"0"` `0` nahi hai, aur ki koi naam gayab bhi ho sakta hai. Ye kaam **ek baar, shuru me, ek function me** karo. Jo bahar aata hai uske types sahi hain aur wo badal nahi sakta, isliye baaki program ko us par kabhi shak nahi karna padta.

## Ek-ek kadam

**1. Hai ya nahi.** Pehle dono tarah ke "nahi hai" ko ek karo: `env[name] ?? ""`. Text khaali ho to default lo. Jis setting ka default nahi hai use `undefined` milta hai, aur wahi hamara "galat" ka nishaan hai.

**2. Text ko sakhti se padho.** `Number` bahut narm hai: `Number("1e1")` 10 hai aur `Number(" ")` 0 hai. `parseInt` usse bhi narm hai, `parseInt("12kg", 10)` 12 hai. Isliye pehle `/^\d+$/` se akshar dekho, phir limits. Haan ya na ke liye `"true"` aur `"false"` se compare karo; baaki kuch bhi, `"yes"` ya `"FALSE"`, galat hai. Yahan andaza lagaya to aisi delivery ka vaada ho jaayega jo koi karta hi nahi.

**3. Jama karo, phir throw.** Har galat setting apna naam list me daalti hai, aur function aage chalta hai. Wo sirf aakhir me, ek baar throw karta hai:

```js
throw Object.assign(new Error(`Bad settings: ${names.join(", ")}`), { names });
```

Tab stall wala sab ek saath theek kar leta hai, har restart par ek nahi. Error me naam hain, values kabhi nahi: kuch settings passwords hoti hain, aur errors log me pahunch jaate hain.

**4. Freeze.** `Object.freeze` pakka karta hai ki koi route galti se sabka discount na badal de.

## Function `env` kyun leta hai

`readSettings(process.env)` aur `readSettings({ TABLES: "12" })` ek hi code chalate hain. Test ko asli environment nahi chahiye, aur ek hi process me do tarah ki settings compare ho sakti hain; `POST /try` yahi karta hai.

Kaam par galat settings wala server aam taur par unhe print karke error ke saath band ho jaata hai, taaki naya version live hi na ho. Yahan wo aapko dikhane ke liye chalta rehta hai. Kai teams ye niyam `zod` schema me likhti hain; `z.coerce.boolean()` se bacho, wo `"false"` ko true maanta hai.

## Aam galtiyan

- **`Number(env.DISCOUNT_PERCENT) || 10`.** Jo stall discount nahi chahta wo 10 percent de deta hai, kyunki `0 || 10` 10 hota hai.
- **`Boolean(env.HOME_DELIVERY)`.** Jo text khaali nahi wo true hai, `"false"` bhi.
- **Pehli galat setting par throw.** Baat sahi hai, par maalik ko teen restart lagte hain.

## Poora solution

[[code-tabs]]
