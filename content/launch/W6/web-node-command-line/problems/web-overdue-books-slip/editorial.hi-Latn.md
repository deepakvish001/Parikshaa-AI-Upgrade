## Idea

Program ke naam ke baad ke words ek chhoti bhasha hain, aur terminal ka har program use ek hi tarah bolta hai: lambe naam, chhote letters, values, `--help`. Isliye `process.argv` ko haath se mat todo. Options bata do, padhne ka kaam `parseArgs` ko do, aur apna code uske liye rakho jo sirf aap jaante ho: value ka koi matlab hai ya nahi.

## Ek-ek kadam

**1. Batao.** Har option ki ek entry:

```js
days: { type: "string", short: "d", default: "1" },
```

Number ka koi type nahi hota. User jo type karta hai wo text hai, isliye default bhi text hai. Muft me `--days=7`, `-d7`, aur do letters ek saath, `-cd 7`, bhi milte hain.

**2. Pakdo.** `parseArgs` apne aap strict hota hai: anjaan option, gayab value ya faaltu word par throw karta hai. Ye user ki galti hai, program ki nahi, isliye use ek line dikhe, stack nahi. `fail` use `console.error` se likhta hai aur 2 se khatam karta hai, wo code jo kai tools "galat bulaya" ke liye rakhte hain. Tab script ise us list se alag pehchaan sakti hai jo bas khaali hai.

**3. Help pehle.** Jo help maangta hai uske liye help hi **jawab** hai: standard output par, exit code 0 ke saath. Tab `node overdue.js --help | less` chalta hai.

**4. Value dekho.** `Number("seven")` `NaN` hai, aur `Number("")` 0 hai. Badalne se pehle text jaancho:

```js
if (!/^\d+$/.test(values.days)) fail(`--days needs a whole number, not "${values.days}"`);
```

**5. Chuno, phir print karo.** Ek `filter` me dono sharten hain. Jo option diya nahi gaya wo `undefined` hai, aur tab har gaon sahi hai.

## Aam galtiyan

- **`Number(values.days) || 1`.** 0 false gina jaata hai, isliye `--days 0` 1 ban jaata hai aur aaj lautne wali kitabein gayab.
- **`--days` ko na dekhna.** Kuch bhi `>= NaN` nahi hota. List khaali aati hai, aur librarian samajhti hai ki koi late nahi.
- **Error ko nikal jaane dena.** Ek galat letter ke liye exit code 1 aur Node ke andar ki das lines.

Kaam par, bahut commands wale tools me aksar `commander` jaisa package hota hai. Do-chaar options ke liye `parseArgs` kaafi hai.

## Poora solution

[[code-tabs]]
