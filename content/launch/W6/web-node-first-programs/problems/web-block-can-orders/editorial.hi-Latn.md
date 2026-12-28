## Idea

Program jo likhta hai use kaun padhta hai? Aksar do alag log. **Result** kisi file me ya agle program me jaata hai. **Message** us insaan ke liye hai jise uske baare me kuch karna hai. Dono ek hi raaste se aate to `Cannot read D:x` orders ke beech me hota, aur Bhola usi list se gaadi bharte.

Ek teesra bhi hai: wo script ya tool jisne program chalaya. Wo koi text nahi padhta. Wo sirf ek number dekhta hai, exit code, aur 0 ka matlab hai "kaam ho gaya".

## Ek-ek kadam

**1. Word ko waisa hi jaancho jaisa type hua.** Rule is baare me hai ki word kaise likha hai, isliye number banane se pehle use test karo:

```js
/^[A-D]:\d+$/.test(word)
```

`^` aur `$` pattern ko poore word par lagate hain, `[A-D]` chaar blocks me se ek hai, aur `\d+` ek ya zyada digits.

**2. Raasta chuno.** Sahi words `console.log` me, galat words `console.error` me.

**3. Galti likh lo aur aage badho.** `process.exitCode = 1` bas number likh kar rakhta hai. Loop chalta rehta hai, aur program khatam hone par Node wo number de deta hai. Baad ki koi line use wapas 0 nahi karti.

**4. Koi word nahi.** Yahan loop ke paas kaam hi nahi, isliye tum kuch na likho to program chupchaap 0 ke saath khatam ho jaayega. Message do, aur code set karo.

## Aam galtiyan

- **Loop ke andar `process.exit(1)`.** Ye program ko wahin khatam kar deta hai, aur galat order ke baad wale sahi orders kabhi nahi aate.
- **`Number` par bharosa.** `Number("")` 0 hota hai, isliye `B:` 0 cans ka order ban jaata hai.
- **`if (!Number(cans))` poochhna.** Ye `B:0` ko phenk deta hai, jo ek sahi order hai.
- **Exit code bhool jaana.** Messages sahi hain, par koi script nahi dekh sakti ki kuch galat hua.

Kaam par exit code bahut kuch tay karta hai. `npm test && npm run deploy` me doosri command tabhi chalti hai jab pehli 0 par khatam ho.

## Poora solution

[[code-tabs]]
