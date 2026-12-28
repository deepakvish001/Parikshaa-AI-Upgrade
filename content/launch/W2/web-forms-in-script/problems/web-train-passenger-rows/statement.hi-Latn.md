Ek parivaar ek train ticket book kar raha hai. **`script.js` likho** taaki page 1 se 6 passengers le sake.

`#rows` me pehli row hai, ek `<fieldset>`. `<template id="empty-row">` browser nahi dikhata: uska `content` copy karne ko ek khaali row hai.

**`Add passenger`** aakhir me ek khaali row jodta hai, aur focus uske `Name` field me jaata hai. Template me labels apne fields ko `id` se pehchaante hain. Page me **koi `id` do baar na aaye**, rows hatane ke baad bhi, aur har label apni row ke field ka ho.

**`Remove`** apni row hata deta hai, aur focus `Add passenger` par jaata hai.

**Har baar iske baad:**

- `<legend>` kehte hain `Passenger 1`, `Passenger 2`, … bina number chhoote.
- Baaki rows me jo type hua wo rehta hai.
- 6 rows hon to `Add passenger` disabled hai aur `#limit` kehta hai `One ticket holds 6 passengers at most`. 6 se kam par wo chalta hai aur `#limit` khaali hai.
- Akeli row ka `Remove` disabled hai; zyada hon to sab chalte hain.

**`Make the list`** form bhejta hai: jaanch browser karta hai, page wahin rehta hai, aur `#ticket` me order se har row ka ek `<li>` hai, purana kuch nahi: `1. Asha, 34, Lower`. Naam saada text rehte hain, `<b>Ravi</b>` bhi.

**Example.** Asha, Ravi aur Meena me se Ravi ki row hati. Ab Meena `Passenger 2` hai, apne naam aur age ke saath.
