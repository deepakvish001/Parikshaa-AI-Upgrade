College ke lost and found desk par bottles aur chargers ka dher lag jaata hai. **`script.js` likho** taaki student ka bheja hua har form board par ek slip ban jaaye, page dobara load hue bina.

`#slip-form` ke fields ke names hain `thing`, `kind`, `finder`, `place` (chaar boxes) aur `kept`.

**Bhejna** `Add slip` button se bhi hota hai aur text field me Enter dabane se bhi. `required` fields ki jaanch browser karta hai: ek bhi khaali ho to slip nahi judti aur form waisa hi rehta hai.

**Slip** `#slips` me ek naya `<li>` hai, jisme isi order me chaar `<p>` hain:

1. Cheez: `Blue steel bottle`
2. Tick ki hui jagahein page ke order me, beech me comma aur space: `Seen at Canteen, Library`. Ek bhi tick na ho to: `Place not known`
3. Kind aur naam: `Bag or bottle, found by Kabir`
4. `Kept with the desk` ya `Kept with the finder`

Sabse nayi slip sabse **upar** aati hai, purani neeche. Type kiya text saada text hi rehta hai, chahe HTML jaisa lage, jaise `<b>Red</b>`.

**Uske baad** form waisa hi hai jaisa page khulte waqt tha (text khaali, boxes bina tick, `The desk` chuna hua), aur focus pehle field `What did you find?` me hai.

**Example.** Board par do slips hain aur Zoya teesri bhejti hai. Uski slip sabse upar aati hai, aur form agle student ke liye taiyaar hai.
