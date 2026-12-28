Chemistry lab me kuch gir jaaye to ek panel pehle kadam dikhata hai. Par top bar ka laal `Call the guard` button **har** pal chalna chahiye, aur modal `<dialog>` use bhi rok dega. **Panel `#panel` ke liye `script.js` likho.** HTML, CSS aur `guard.js` pakke hain.

**Khulna**

- `Spill here` button par click panel dikhata hai (`hidden` hatao). `#where` me button ka `data-bench` aata hai, jaise `Bench 2`.
- Focus `Gloves are on` par jaata hai.

**Jab tak khula hai**

- `#help`, jisme guard ka button hai, pehle jaisa chalta hai. Wahan click se panel band nahi hota.
- Panel ke bahar **baaki sab** (list, `Timetable`, `Lab rules`) dikhta rehta hai aur `disabled` nahi hai, par na click leta hai na focus, aur screen reader use chhod deta hai. Check aise link ya button par focus karne ki koshish kare to focus wahin rehta hai jahan tha. Wo `Spill here` par click kare to `#where` nahi badalta.
- `Tab` is order me gol ghoomta hai: `Gloves are on`, `Windows are open`, `Close`, `Call the guard`, aur phir `Gloves are on`. `Shift+Tab` ulti taraf ghoomta hai.

**Band hona**

- `Close` (`#close`) aur `Escape` key panel ko band karte hain, `Escape` tab bhi jab focus `Call the guard` par ho.
- Focus us button par wapas jaata hai jisne panel khola tha, aur poora page phir use ho sakta hai.

**Example.** `Close` se `Tab` `Call the guard` par jaata hai. Wahan `Escape` panel ko band karta hai.
