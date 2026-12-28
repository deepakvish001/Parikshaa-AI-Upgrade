## Idea

Achha command line program do logon se baat karta hai. **Standard output** result ke liye hai, use koi doosra program bhi padh sakta hai. **Standard error** insaan ke liye hai, jab kuch galat ho. **Exit code** shell ko batata hai ki dono me se kya hua. Isliye program pehle sab padhta aur jaanchta hai, aur result tabhi print karta hai jab kuch galat hone ko na bacha ho.

## Ek-ek kadam

**1. Words.** `process.argv` me pehle Node aur script hote hain, isliye user ke words place 2 se shuru hote hain. `--out` aur uske baad ka word list se nikaal lo, jo bacha wo ledger ka naam hai.

**2. Text.** `readFileSync(0)` standard input padhta hai, kyunki 0 uska number hai. Padhne ko `try` me rakho, taaki file na mile to ek seedhi line aaye, Node ka lamba error nahi.

**3. Lines.** Sab par chalo aur galat wali ek list me rakho:

```js
const found = /^(\d{4}-\d{2}-\d{2}) (\d+(?:\.\d+)?)$/.exec(line.trim());
if (found === null) wrong.push(`line ${i + 1}: ${line.trim()}`);
```

**4. Faisla.** List khaali nahi hai to use `console.error` se print karo aur `process.exit(2)` se niklo. File iske baad hi likhi jaaye.

**5. Bilkul sahi jod.** `0.1 + 0.2` ka jawab `0.30000000000000004` hai. Isliye poore numbers gino: doodh millilitre me, paise paise me. Divide ek hi baar, end me.

## Aam galtiyan

- **Pehli galat line par ruk jaana.** User use theek karta hai, phir chalata hai, aur agli milti hai. Sabka naam ek saath batao.
- **Galti ke liye `console.log`.** Tab message `node milk.js ledger.txt > bill.txt` ke andar chala jaata hai.
- **File pehle likhna.** Tab galat ledger bhi ek aisa bill chhod deta hai jo sahi lagta hai.

## Poora solution

[[code-tabs]]
