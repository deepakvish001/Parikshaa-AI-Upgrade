**`script.js` likho** taaki har bheja form board par slip bane, page reload bina.

`#slip-form` ke fields ke names: `thing`, `kind`, `finder`, `place` (chaar boxes), `kept`.

**Send** `Add slip` button aur text field me Enter dono se. `required` fields browser check karta hai: koi khaali ho to slip nahi, form wahi.

**Slip** `#slips` me naya `<li>`, is order me chaar `<p>`:

1. Cheez: `Blue steel bottle`
2. Ticked jagahein page order me, comma aur space se: `Seen at Canteen, Library`. Koi nahi to: `Place not known`
3. Kind aur naam: `Bag or bottle, found by Kabir`
4. `Kept with the desk` ya `Kept with the finder`

Nayi slip sabse **upar**. Typed text saada hi, `<b>Red</b>` bhi.

**Phir** form page khulne jaisa (text khaali, boxes unticked, `The desk` chuna), aur focus pehle field `What did you find?` me.

**Example.** Board par do slips, teesri bheji. Wo upar, aur form agle student ke liye tayyar.
