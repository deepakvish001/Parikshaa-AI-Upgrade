Hilti hui berth par log railway ke complaint form me bhool jaate hain ki kahan the. **`script.js` likho** taaki wo jagah dikhe aur usi part me madad mile.

Locked page me teen parts hain, `#journey`, `#trouble` aur `#person`. Har ek `<fieldset class="part">` hai, jisme uske fields hain, ek `.help` text, aur do chhote texts, `.state` aur `.visits`.

**Jab focus bahar se kisi part me aata hai**

- Part ko class `here` milti hai, aur uske `.help` se `hidden` hat jaata hai.
- `.visits` ise ginta hai: `Visits: 1`, agli baar `Visits: 2`. Har part apni ginti alag rakhta hai.

**Jab tak focus usi part ke andar ghoomta hai**, kuch nahi badalta. `Where is my PNR?` bhi kisi field ki tarah apne part ka hai.

**Jab focus part se nikalta hai**

- Class `here` hat jaati hai, aur `.help` par phir se `hidden` hota hai.
- `.state` kehta hai `Finished`, ya `Not finished` agar `required` wala koi field khaali hai ya usme sirf spaces hain. Usse pehle wo `Not started` kehta hai.

Khaali jagah ya saade text par click se focus har field se hatta hai, yaani part se bhi.

**Example.** `PNR number` me click karo, phir `Coach and berth` me: pehla part kehta hai `Visits: 1` aur abhi bhi `Not started`. Ab `Your name` me click karo: pehla part kehta hai `Not finished`, uski help gayi, aur teesre ki dikhti hai.
