**`script.js` likho** taaki ticket page 1 se 6 passengers le.

`#rows` me pehli row `<fieldset>`. `<template id="empty-row">` ka `content` copy karne wali khaali row.

**`Add passenger`** ant me khaali row jodta hai aur uske `Name` par focus. Template me labels `id` se fields pakadte hain. Page me **koi `id` do baar nahi**, rows hatane ke baad bhi, aur har label apni row ke field ka.

**`Remove`** apni row hatata hai aur `Add passenger` par focus.

**Har baar baad me:**

- `<legend>` `Passenger 1`, `Passenger 2`, … bina gap.
- Baaki rows ka text rahe.
- 6 rows par `Add passenger` disabled aur `#limit` `One ticket holds 6 passengers at most`. 6 se kam par chalu, `#limit` khaali.
- Akeli row ka `Remove` disabled; zyada hon to sab chalein.

**`Make the list`** form bhejta hai: browser check, page wahin, `#ticket` me har row ka `<li>`, order me, purana kuch nahi: `1. Asha, 34, Lower`. Naam saada text, `<b>Ravi</b>` bhi.

**Example.** Asha, Ravi, Meena me Ravi ki row hati. Meena ab `Passenger 2`, naam aur age ke saath.
