## Idea

Jab file system mana karta hai, to Node ek `Error` throw karta hai jiske `error.code` me ek chhota naam hota hai. Message logon ke liye hai aur badal sakta hai; code programs ke liye hai. Teen code baar-baar milte hain: **`ENOENT`** (is naam ka kuch nahi hai), **`EEXIST`** (pehle se hai) aur **`EISDIR`** (ye ek directory hai).

Achha `catch` sirf wahi sambhalta hai jise wo jaanta hai. Baaki sab wo **phir se throw** karta hai, kyunki disk bhar jaaye to use "no such page" nahi kehna chahiye.

## Ek-ek kadam

**1. Panna ek hi kadam me banao.** Flag `wx` ka matlab hai: likho, par naam pehle se liya hua ho to fail ho jao.

```js
writeFileSync(file, `${text}\n`, { flag: "wx" });
```

Agar pehle `existsSync` se poochho, to tumhare sawaal aur likhne ke beech koi doosra program panna bana sakta hai, aur uska text kho jaata hai.

**2. Har command kis cheez ki ummeed rakhta hai.** `show` me `ENOENT` ka matlab hai ki panna nahi hai. `new` me matlab hai ki folder nahi hai. Isliye jaane hue codes ki list command ki apni hoti hai.

**3. Batao ya aage jaane do.** Code ko list me dhoondho. Nahi mila to `throw error`: Node error print karta hai aur exit code 1 se khatam hota hai. Mila to `console.error` se print karo aur exit code set karo. Tab jis script ne tumhe bulaya wo bina shabd padhe 3, 4 ya 5 par kaam kar sakti hai.

## Aam galtiyan

- **Khaali `catch`, ya jo sabke liye ek hi baat kahe.** Chowkidar khoya hua panna dhoondhta rehta hai jabki path hi galat hai.
- **Failure ke liye `console.log`.** `node diary.js show july/20.txt > copy.txt` me message copy ke andar chala jaata.
- **Exit code nahi dena.** Tab shell samajhta hai ki sab theek raha.

## Poora solution

[[code-tabs]]
