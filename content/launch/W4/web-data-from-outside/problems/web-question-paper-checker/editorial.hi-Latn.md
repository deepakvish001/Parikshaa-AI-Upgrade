## Idea

Jo function na kehta hai, wo sirf na keh sakta hai. Andar tak bane paper me isse kisi ko madad nahi milti: chaalees questions me se kaunsa? Jo function **throw** karta hai, wo jagah ko saath le ja sakta hai. Aur kyunki wo sirf sahi value par laut kar aata hai, TypeScript call ke baad ki lines par bharosa kar sakta hai.

## Kadam dar kadam

**1. Chaar chhoti jaanch.** Object, list, text, number. Har ek ko value aur uski jagah ka naam milta hai, aur wo ya to laut aati hai ya throw karti hai. Return type compiler ko batata hai ki laut aane ka matlab kya hai:

```ts
function checkText(value: unknown, place: string): asserts value is string
```

`checkObject` me teen test hain, kyunki `typeof` `null` aur list ke liye bhi `"object"` kehta hai.

**2. Chhoti se badi banao.** `checkQuestion` pehle `checkObject`, phir `checkText`, phir `checkNumber` ko bulata hai. `checkSection` har question ke liye `checkQuestion` ko bulata hai, aur `checkPaper` `checkSection` ko. Har level jagah me apna tukda jodta hai: `sections[1]`, phir `.questions[0]`, phir `.marks`.

**3. Kram throw ko sambhalne do.** Paper par waise chalo jaise padhne wala chalta hai, har question ko poora karke. Pehla throw saare levels se ek saath bahar aata hai, isliye pehli galti hi sunai deti hai.

**4. `catch` par bharosa mat karo.** Kuch bhi throw ho sakta hai, `null` bhi, isliye `error` `unknown` hai. Sabse chhoti kism se sabse badi tak poochho: `PaperError`, `SyntaxError`, `Error`, baaki sab. Pehle dono bhi `Error` hain; aakhir me poochhoge to wo kabhi nahi milenge.

**5. Focus ka dhyan rakho.** Pehle message likho, phir focus do, kyunki khaali message page par hota hi nahi. Escape par pehle focus wapas le jaao, uske baad message khaali karo.

## Aam galtiyan

- **Har cheez ke liye `error.message`.** Teacher ko text ki kisi position ke baare me browser ke apne shabd milte hain, aur `null` ka to koi message hi nahi.
- **Pehle saare sections, phir saare questions.** Loops saaf hain, par jo galti batayi wo aakhri page par ho sakti hai jabki pehla page bhi galat hai.
- **Jaanch ke andar `value as Paper`.** Jis ek jagah ko dekhna tha, wahi ab nahi dekhti, aur `null` use tod deta hai.
- **Focus rehte message chhupana.** Keyboard phir page ke sabse upar se shuru karta hai.

## Poora solution

[[code-tabs]]
