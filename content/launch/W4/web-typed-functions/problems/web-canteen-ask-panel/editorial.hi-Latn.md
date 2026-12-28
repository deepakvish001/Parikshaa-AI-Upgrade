## Idea

`Promise<boolean | string | null>` galat nahi hai, par bulane wale ko bahut kam batata hai. `main.ts` ne haan-ya-na wala sawaal poochha, phir bhi use text ki jaanch karni padti. Hum isse zyada jaante hain: **kaunsa** jawab aayega ye is par hai ki function **kaise** bulaya gaya. Overloads yahi kehte hain, bulane ke har tareeke ki ek line.

```ts
export function ask(question: string): Promise<boolean>;
export function ask(question: string, choices: readonly string[]): Promise<string | null>;
```

In lines me body nahi hoti. Body wala ek function inke neeche hota hai, aur uska apna chauda type bulane wale ko nahi dikhta. TypeScript lines ko upar se padhta hai aur jo pehli baithe use le leta hai.

**Union kab kaafi hai.** Agar har call ke jawab ka type ek hi hai, to overloads mat likho. `show(value: string | number): void` ek hi line hai, aur wo aisi value bhi leta hai jo khud `string | number` ho. Do overloads, har type ka ek, us value ko rok dete.

## Kadam dar kadam

**1. Pehle khaali list.** Chunne ko kuch nahi hai, isliye `Promise.resolve(null)` kuch bhi banane se pehle baat khatam kar deta hai.

**2. Yaad rakho kisne poochha, phir khula sawaal band karo.**

```ts
const asker = document.activeElement;
closeOpen?.();
```

Order zaroori hai. Band karne se focus pehle button par laut jaata hai, isliye ek line baad `activeElement` galat hota hai.

**3. Bahar jaane ka ek hi raasta.** Har button, `Escape` aur agla sawaal `finish` par khatam hote hain: panel hatao, focus lautao, promise ko jawab do. Raasta ek ho to koi kadam chhoot nahi sakta.

**4. Pehle banao, phir focus do.** Element focus tabhi le sakta hai jab wo page me ho, isliye `buttons[0].focus()` sabse aakhir me hai.

## Aam galtiyan

- **Doosre sawaal ke liye bas `#ask` khaali karna.** Panel chala gaya, par pehle promise ko kabhi jawab nahi milta, aur uske `await` ke baad ka code kabhi nahi chalta.
- **`activeElement` der se padhna.** Focus us button par pahunchta hai jisne pehle poochha tha.
- **Sirf `if (choices)` dekhna.** Khaali list truthy hai, isliye aisa panel khulta hai jisme `Close` ke siwa kuch nahi.
- **`Promise<any>`.** `main.ts` chup hai, par wo asli galti par bhi chup rehta.

## Poora solution

[[code-tabs]]
