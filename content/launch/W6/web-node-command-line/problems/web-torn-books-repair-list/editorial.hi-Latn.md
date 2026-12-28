## Idea

Commands wala tool ek naam ke neeche kai chhote programs hai. Har ek ke apne options hain aur words ki apni ginti. Isliye unhe ek **table** me likho, har galat call usi table se pakdo, aur file ko uske baad hi chhuo. Tool ko jo yaad hai wo file me hai aur kahin nahi: har run use padhta hai, badalta hai aur khatam.

## Ek-ek kadam

**1. Command.** Pehla word entry chunta hai, baaki us entry ke options ke saath `parseArgs` ko jaata hai:

```js
list: { run: list, options: { all: flag }, words: 0 },
```

Ab `list --urgent` anjaan option hai, uske liye ek line code bhi nahi. `allowPositionals` title aur id ko aane deta hai, aur `--` samjha jaata hai: uske baad sab seedhe words hain, dash ho ya na ho.

**2. Do tarah ki naakami.** 2 kehta hai "mujhe galat bulaya", 1 kehta hai "samajh gaya, par ho nahi saka". Script `repairs done 4 || echo "ask Meera"` likh sakti hai, ya number dekh kar dono ko alag kar sakti hai.

**3. File padhna.** File na hona aur file toota hona do alag baatein hain. Error ka code dekho:

```js
if (error.code === "ENOENT") return { nextId: 1, repairs: [] };
```

Jo file hai par samajh nahi aati, usme kisi ki mehnat hai. Ruk jao, aur use insaan ke theek karne ke liye chhod do.

**4. Ids.** Ho sakta hai kisi ne kitab ke andar parchi par "5" likha ho. 5 dobara diya to parchi jhooth bolegi. Na kitabon ki ginti, na sabse badi id jaan sakti hai ki kya kaata gaya, isliye file `nextId` yaad rakhti hai.

**5. Asli command.** `bin` npm ko batata hai ki kaunsa naam kis file ka hai. Is folder me `npm link` ke baad `repairs list` har jagah chalta hai. Linux aur macOS par shell ko `#!/usr/bin/env node` line chahiye taaki pata ho ki file kaun padhega; JavaScript khud use chhod deta hai.

## Aam galtiyan

- **Sabke aas-paas `catch { return empty; }`.** Ek bracket gayab, ek `add`, aur poori list gayi.
- **Sab commands ke liye ek hi options.** Tab galat option chup-chaap an-dekha ho jaata hai.
- **Aakhri jaanch se pehle save karna.** Pehle id aur title jaancho; `save` end me aata hai.

Kaam par log doosri file me likh kar use pehli ke upar rename bhi karte hain, taaki bijli jaane par aadhi list kabhi na bache.

## Poora solution

[[code-tabs]]
