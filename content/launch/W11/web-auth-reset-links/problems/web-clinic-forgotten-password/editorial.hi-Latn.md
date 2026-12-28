## Idea

Kuch minute ke liye reset link **password jitna hi taakatwar** hota hai. To usse waisa hi bartaav karo: koi andaza na laga sake, hum use jaisa hai waisa na rakhein, wo jaldi khatam ho, aur ek baar me kharch ho jaaye. Aur use maangne wala form poori duniya ke liye khula hai, isliye wo ye na bataye ki account kiska hai.

## Ek-ek kadam

**1. Sabke liye ek jawab.** Anjaan email par `404` dene se form ek list ban jaata hai ki clinic me kaun kaam karta hai. Ise *user enumeration* kehte hain. Words ek jaise hon, aur waqt bhi, kyunki insaan ko dhoondhne aur chitthi likhne me kuch na karne se zyada time lagta hai. Yahan jawab pehle jaata hai aur kaam baad me hota hai:

```js
res.status(202).json({ message: "If this email is with us, a letter is on its way." });
const person = await personByEmail(email);
if (person === null) return;
```

Kaam par chitthi aksar ek queue me jaati hai, jiska asar yahi hai.

**2. Hash rakho.** `links.json` har backup me hoti hai. Usme token hue, to copy padhne wala har khula link use kar sakta hai. SHA-256 ko key banao, aur token wapas aaye to uska phir se hash karke wahi dhoondho. Ek seedha, tez hash kaafi hai: 32 random bytes ki saari values koi try nahi kar sakta. Password chhota hota hai, isliye use scrypt jaisa dheema hash chahiye.

**3. Ek ant.** `now()` **milliseconds** me ginta hai, to 15 minute `15 * 60 * 1000` hain. `now() >= kept.endsAt` hote hi link khatam.

**4. `/reset` me kram.** Token ki shape, password ki shape, link, uska ant. Tabhi link hatao aur password badlo. Link pehle hata diya, to nau characters ka password us insaan se ek nayi chitthi mangwata hai.

**5. Login nahi.** Ab wo naye password se login karta hai, usi ek raaste par jahan login ke saare niyam khade hain. Jo reset login bhi kara de, wo doosra raasta hai jiski pehredaari bhi kisi ko karni padegi.

## Aam galtiyan

- **Status wahi, par words alag.** "A letter is on its way" aur "If this email…" me fark dikh jaata hai.
- **Link ko `Host` se banana.** Address settings se aata hai, jaise welcome chitthi me.
- **Reset maangne par account lock karna.** Phir koi bhi ajnabi Farida ko bahar rakh sakta hai.

Reset se pehle ke khule sessions yahan abhi chalte rehte hain, aur ek hi pal me do reset ke baare me socha nahi gaya. Wo agla problem hai.

## Poora solution

[[code-tabs]]
