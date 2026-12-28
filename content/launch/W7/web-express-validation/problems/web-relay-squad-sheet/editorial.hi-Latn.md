## Idea

Sheet ek shape ke andar shape hai: squad, uske andar list, aur list ki har jagah par ek runner. Har shape ek baar likho aur ek ko doosre me rakh do. Phir validator poori sheet par khud chalta hai, aur har galti apne **path** ke saath aati hai, yaani upar se galat jagah tak ka raasta.

## Ek-ek kadam

**1. Do object, do bartaav.** `z.object` anjaan fields chhod deta hai. `z.strictObject` unhe mana karta hai. Jisne `coachName` type kiya wo sochta hai ki save ho gaya, isliye squad strict hai. Software ke row number se kisi ka nuksaan nahi, isliye runner unhe bas chhod deta hai.

**2. Kitne.** `z.array(Runner)` par `.min(4)` aur `.max(6)` runners ginte hain, unke andar ka koi number nahi. Yahan ki galti ka path `["runners"]` hota hai.

**3. Do baar aaya bib.** Ek runner doosron ko nahi dekh sakta, isliye niyam list par lagta hai. Ab tak dekhe bibs ek set me rehte hain:

```js
if (seen.has(bib)) ctx.addIssue({ code: "custom", path: [i, "bib"], message: "…" });
```

Ye `path` list se shuru hota hai. `runners` zod khud aage jod deta hai. Ye niyam tabhi chalta hai jab har runner apne aap me sahi ho, isiliye statement is galti ko agli baar tak rukne deta hai.

**4. Path se text.** `["runners", 2, "bib"]` ban jaata hai `runners[2].bib`: number square brackets me, naam ke aage dot. Khaali path ka matlab hai khud body.

**5. Anjaan fields.** Ye saari **ek hi** issue me aati hain, code `unrecognized_keys` ke saath, aur naam `issue.keys` me hote hain. Path sirf wo object batata hai jisme ye padi hain. `flatMap` har naam ki ek alag error bana deta hai.

**6. Wahi save karo jo check hua.** `sent.data` saaf copy hai. `req.body` me ab bhi wo sab hai jo caller ne bheja.

## Aam galtiyan

- **Sahi check ke baad `req.body` save karna.** Check pass hota hai, phir bhi blood group list me pahunch jaate hain.
- **Chupchaap chhod dena.** `runers` likhkar bheje squad ko ajeeb jawab milta hai ki `runners` nahi hai. `runers` ka naam bhi batao to typing ki galti turant dikhti hai.
- **Sirf padosi se compare karna.** Wahi bib pehli aur aakhri jagah par ho sakta hai.
- **`runners.2.bib`.** `path.join(".")` jaldi ban jaata hai, par statement brackets maangta hai.

Kaam par jab form ko errors ek tree ki tarah chahiye hon, to log aksar zod ka apna `z.treeifyError` use karte hain.

## Poora solution

[[code-tabs]]
