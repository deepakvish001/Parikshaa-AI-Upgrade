## Idea

Table ka ek niyam hai jo akeli line ka nahi: pehli row tabhi print ho sakti hai jab **aakhri** pata ho, kyunki sabse lambi wahi ho sakti hai. Isliye program teen round me chalta hai: sab padho, naapo, print karo. Aur wo do raaston par bolta hai. Jo deewar par jaana hai wo standard output par, jo librarian ko jaanna hai wo standard error par.

## Ek-ek kadam

**1. Text kahan se aata hai.** `const [file = "-"]` "koi naam nahi" ko `-` bana deta hai, to ek case kam. `readFileSync(0)` standard input ko end tak padhta hai.

**2. Lines alag karo.** `;` par split karo aur har field ko `trim` karo. Isse wo `\r` bhi hat jaata hai jo Windows ki file line ke end me chhodti hai. **Saari** lines par `entries()` se chalo, taaki `i + 1` wahi number ho jo librarian ko editor me dikhta hai.

**3. Naapo.** Headings bhi baaki jaisi hi ek row hain:

```js
const widths = HEADINGS.map((_, at) => Math.max(...rows.map((row) => row[at].length)));
```

Headings `rows` me hain, isliye khaali list ke liye alag case nahi chahiye: tab width headings ki hi hoti hai.

**4. Bharo aur print karo.** `padEnd` text ke baad space lagata hai, `padStart` number se pehle, taaki ikai ke neeche ikai aaye. `join("  ")` beech ki jagah banata hai.

**5. Batao kaisa raha.** Kuch lines kaam ki nahi thi, par table phir bhi kaam ki hai. Isliye use print karo, aur baat exit code ko kehne do: yahan 3 matlab "table hai, par poori nahi". Script yahan ruk sakti hai, insaan aage badh sakta hai. `process.exitCode = 3` code set karta hai aur program ko khud khatam hone deta hai.

## Aam galtiyan

- **Fixed width**, jaise `padEnd(20)`. Ye 21 letters ke pehle title tak hi chalti hai.
- **Tab.** Tab aath ke agle stop par koodta hai, isliye lamba title apni row ko baakiyon se ek stop aage khiska deta hai.
- **Skip hui lines ke liye `console.log`.** Screen par theek lagta hai; `> wall.txt` shikayatein deewar par laga deta hai.

`length` English letters ke liye sahi hai. Hindi lipi me matra ki apni length hoti hai par chaudai nahi, isliye aisi table ko `string-width` jaisa package chahiye.

## Poora solution

[[code-tabs]]
