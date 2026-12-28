## Idea

Doosra program start karne ke do tareeke hain. `exec` text ki ek line leta hai aur use **shell** ko deta hai, wahi program jo terminal me aapka likha padhta hai. Shell ke liye `;`, `&`, `"` aur `$( )` hukm hain. `execFile` program ko seedha start karta hai aur use **arguments ki list** deta hai. Use koi shell nahi padhta, isliye text ka nishaan bas nishaan rehta hai. Anjaan insaan ka text us list me jaata hai, shell ki line me kabhi nahi.

## Ek-ek kadam

**1. Start karo.** `promisify` `execFile` ke callback ko promise bana deta hai:

```js
const { stdout } = await run(process.execPath, ["old-search.js", "--", text]);
```

`process.execPath` wahi Node hai jo abhi chal raha hai, isliye ye wahan bhi chalta hai jahan path par `node` nahi hai.

**2. Do dash.** Shell na ho tab bhi purana program apne arguments khud padhta hai. `-2 Degrees` use option lagta hai, aur wo 2 se khatam ho jaata hai. Isse bura ye ki koi anjaan asli options chala sakta hai. Zyadatar programs, ye bhi, `--` ke baad sab kuch seedha text maante hain.

**3. Wo kaise khatam hua.** 0 ke siwa har exit code par promise reject hota hai. Isliye error ko dekho:

- `error.code` exit code hai. 1 ka matlab "kuch nahi mila", aur wo achha jawab hai: `[]`.
- Signal ke baad `error.code` `null` hota hai, aur `error.signal` me uska naam, jaise `"SIGKILL"`.

Isliye theek 1 ko poocho aur baaki ko aage throw karo. Maare jaane se pehle print hui lines poora result nahi hain; unhe chhod do.

## Aam galtiyan

- **Quotes ko escape karke `exec` par hi rehna.** Phir `$(touch hacked.txt)` aata hai, uske baad backtick. Aapko har shell ka har nishaan pata hona chahiye.
- **`execFile` me `shell: true`.** Isse shell wapas aa jaata hai, apne saare nishaanon ke saath.
- **`error.code <= 1`.** JavaScript me `null <= 1` `true` hai, isliye maara gaya program "kuch nahi mila" ban jaata hai.
- **`catch { return []; }`.** Catalogue toota hai, aur readers maante hain ki library me kitabein hi nahi.

`execFileSync` bhi yahi results deta hai, par purana program khatam hone tak kisi aur ko jawab nahi milta.

## Poora solution

[[code-tabs]]
