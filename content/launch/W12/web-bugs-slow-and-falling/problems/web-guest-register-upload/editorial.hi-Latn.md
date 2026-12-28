## Pehle maine kya dekha

Maine dheeme office se register bhejwaya, aur usne ye kaha:

```
POST /ops/send {"guests": 200}   →   {"gaveUpAfter": 1}
```

Pehle chaalees guests bheje gaye, aur `registers/` me kuch nahi badla. To wo the kahan? Na khoye, na mana hue. Wo **memory me** the, baaki sab ke intezaar me.

## Memory kahan jaati hai

```js
registers.post("/:month", rightSize, express.text({ limit: LARGEST }), async (req, res) => {
  await save(month, req.body);
```

`req.body` aaram ki cheez hai: route tab shuru hota hai jab sab aa chuka ho. Pareshani bhi yahi hai. Tab tak `express.text` poora text pakde rakhta hai. 40 MB ka ek register koi badi baat nahi. 1 tareekh ko bees offices, sab dheemi line par, matlab ek hi samay memory me bees poore register.

## Aur screens jo ruk jaati hain

Doosri report ke liye maine October ke "Seen twice" se pehle aur baad me `/ops` dekha. Nau guests, aur `looks` lagbhag do sau badh gaya. `seenTwice` saare guests par chalta hai, aur **har ek** ke liye saare guests ko phir se filter karta hai. Nau guna nau kuch nahi. Das hazaar guna das hazaar matlab das crore comparisons, aur Node unhe ek hi baar me karta hai. Tab tak kisi aur ko jawab nahi milta.

## Repair

Request khud tukdon ki ek stream hai. `save` tukde leta hai aur har ek ko aate hi likh deta hai:

```js
for await (const piece of pieces) await file.writeFile(piece);
await file.close();
await rename(draft, pathOf(month));
```

Draft pehle bhi achha khayal tha, ab wo zaroori hai: line toote to `for await` error throw karta hai, draft hat jaata hai, aur purane register ko kisi ne chhua hi nahi.

Guests ki ginti guzarte-guzarte hoti hai. Jaal yahin hai: tukda wahan khatam hota hai jahan network chahe, line ke beech me, ya Zoë ke `ë` ke beech me, jisme do bytes hote hain. Isliye bytes disk par jaise hain waise hi jaate hain, aur counter adhoora hissa sambhaal kar rakhta hai:

```js
const lines = (unfinished + text).split("\n");
unfinished = lines.pop();
```

`TextDecoder` `{ stream: true }` ke saath aadhe akshar ke liye yahi karta hai.

List ke liye ek hi baar chalna kaafi hai. Har guest ek `Map` me jaata hai, digits aur saaf kiye naam se bani key ke neeche. `Map` yaad rakhta hai ki keys kis order me aayi, isliye list pehle jaisi rehti hai.

## Jaldi wale repair kyun kaafi nahi

- **Har tukde par `piece.toString()`.** Poori lines wale har test me chalta hai. Beech me kate to ek akshar ke do hisse `��` ban jaate hain, aur ek line do gini jaati hai.
- **Seedha `2026-11.txt` me likhna.** Purana register pehle hi tukde par gaya. Naya toot jaaye to police ko aadha mahina milta hai.
- **Do guests ke beech pause** (`setImmediate`). Baaki screens phir chalti hain, par das crore comparisons wahin hain, aur jawab aur bhi der se aata hai.
- **`Map` me naam jaisa likha hai waisa.** Tez hai, aur `MARY  KURIAN` ek naya guest ban gayi.

## Agli baar jaldi kaise dikhe

Har upload par poochho: meri pehli line chalne se pehle iska kitna hissa memory me hai? Aur har loop par poochho: uske andar kya hai, aur kya *wo* bhi usi list par chalta hai? Nau guests ke test data me dono galtiyan dikhti nahi. Ek counter unhe turant dikha deta hai.

## Poora solution

[[code-tabs]]
