## Idea

`readFile` poori file memory me rakh deta hai, aur phir `split` har line ke liye ek aur value banata hai. Chhote log me ye kabhi dikhta nahi. Saal bhar ke log me dikhta hai: Node "heap out of memory" bol kar ruk jaata hai, aur `try` use pakad nahi sakta.

Par is sawaal ke liye do lines ek saath kabhi chahiye hi nahi. Chahiye **haath wali line, aur pehle jo aaya uske baare me kuch numbers**. Tab 15 MB ki file ho ya 9 GB ki, memory utni hi lagti hai.

## Ek-ek kadam

**1. Lines ka stream.** `createReadStream` file ko 64 KB ke tukdon me deta hai. `readline` unse lines banata hai, aur `for await` unhe ek-ek karke deta hai:

```js
const lines = createInterface({ input: createReadStream(file), crlfDelay: Infinity });
for await (const line of lines) { … }
```

`crlfDelay: Infinity` se `\r\n` ek hi line end maana jaata hai, chahe tukda dono ke beech me khatam ho.

**2. Socho kya yaad rakhna hai.** Abhi kaun sa din hai, wo red ho chuka ya nahi, abhi chal raha run, aur ab tak ka best run. Aur kuch nahi.

**3. Naya din.** Pichhla din red nahi hua to uska run khatam. Isse bina reading wala din bhi sambhal jaata hai.

**4. Din red hota hai.** Uski sirf pehli oonchi reading matter karti hai. Run ek badhta hai, aur **usi waqt** best se compare hota hai.

## Aam galtiyan

- **Tukdon ko khud split karna.** Tukda kahin bhi khatam ho jaata hai: `-140` ka `-1` aur `40` ban jaata hai, aur shaant din red ho jaata hai. Chhoti file ek hi tukda hoti hai, isliye tumhare tests hare rehte hain.
- **Run khatam hone par hi compare karna.** File ke aakhri run ko koi khatam nahi karta.
- **Best run ke liye `>=`.** Tab barabar ke do runs me baad wala jeet jaata hai.

## Poora solution

[[code-tabs]]
