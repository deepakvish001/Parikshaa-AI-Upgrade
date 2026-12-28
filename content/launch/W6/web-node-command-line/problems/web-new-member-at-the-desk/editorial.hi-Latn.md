## Idea

Terminal par sawaal baatcheet jaisa lagta hai, par program ko sirf **lines ki stream** dikhti hai. Koi waada nahi ki line apne sawaal ke baad hi aayegi. Tez clerk pehle se type kar deta hai, aur file se saari lines ek saath aati hain. `rl.question()` sirf wo line sunta hai jo uske intezaar me aaye; beech me aayi lines kho jaati hain. Isliye lines ko queue me rakho, aur har sawaal agli line le.

## Ek-ek kadam

**1. Queue.** Interface me ek pehle se hai, uska async iterator. Use ek hi baar lo, pehle `await` se pehle, taaki wo shuru se har line rakhe:

```js
const rl = createInterface({ input: process.stdin });
const lines = rl[Symbol.asyncIterator]();
```

**2. Ek sawaal.** Use likho, phir agli line lo:

```js
process.stderr.write(question);
const { value, done } = await lines.next();
```

`done` wo batata hai jo `rl.question()` nahi bata sakta: input khatam hai, jawab ab kabhi nahi aayega. Tab sawaalon ki chain hamesha intezaar karti hai, aur Node exit code 13 aur unsettled top-level `await` ki warning ke saath haar maan leta hai.

**3. Sahi hone tak poochho.** Yahan `while` hai, kyunki doosra jawab bhi galat ho sakta hai. Ek function sawaal, niyam aur shikayat leta hai, aur naam, gaon, phone teeno ke kaam aata hai.

**4. Do outputs.** Clerk ko screen par dono dikhte hain. Par `>> cards.txt` sirf standard output leta hai, isliye wahan sirf card ho.

**5. Haan ek faisla hai.** Ye poochho ki jawab `y` **hai** ya nahi, ye nahi ki wo `n` se alag hai. Khaali line ko "nahi" maanna hi surakshit hai.

## Aam galtiyan

- **Sirf haath se test karna.** Dheere type karne wale ke saath `rl.question()` ki chain har baar chalti hai. Ek baar `< answers.txt` ke saath chalao.
- **Doosri koshish ke liye `if`.** `12345` aur phir `1234` se bhi card ban jaata hai.
- **`^` aur `$` ke bina `/\d{10}/`.** Ye barah digits ke andar bhi das dhoondh leta hai.

Kaam par `@inquirer/prompts` jaise packages menu aur chhupe password dete hain. Neeche lines wahi hain.

## Poora solution

[[code-tabs]]
