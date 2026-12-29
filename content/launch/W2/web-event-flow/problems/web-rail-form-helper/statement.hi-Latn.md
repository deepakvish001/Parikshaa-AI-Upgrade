**`script.js` likho** taaki railway complaint form dikhaye ki user kis part me hai aur us part ki help de.

Locked page me teen parts `#journey`, `#trouble`, `#person`. Har `<fieldset class="part">` me fields, `.help`, `.state`, `.visits`.

**Jab focus bahar se part me aaye**

- Part ko class `here`, `.help` se `hidden` hate.
- `.visits` gine: `Visits: 1`, phir `Visits: 2`. Har part alag.

**Usi part ke andar focus ghoome** to kuch na badle. `Where is my PNR?` bhi apne part ka hai.

**Jab focus part chhode**

- `here` hate, `.help` par phir `hidden`.
- `.state` `Finished`, ya `Not finished` agar koi `required` field khaali ya sirf spaces. Usse pehle `Not started`.

Khaali jagah ya saade text par click focus har field se hata deta hai, part se bhi.

**Example.** `PNR number`, phir `Coach and berth`: pehla part `Visits: 1`, `Not started` hi. Ab `Your name`: pehla `Not finished`, help gayi, teesre ki dikhti hai.
