**`script.js` me function `onTap(spot)` likho** taaki coach drawing par tap se berth chune.

`page.js` har tap par bulata hai. `spot` ungli ke neeche ka sabse chhota element: berth, ya uska number, shabd, chhota bed, bed ki line; ya farsh ya bay ka title.

Har berth par class `berth`, `data-number`, `data-kind`. Wo `.bay` ke andar hai, har bay ka apna `.bay-title`.

**Berth ke bahar tap** kuch nahi badalta.

**`booked` berth par tap:** `#message` `Berth 4 is taken`. Aur kuch nahi.

**`ladies` class wale bay ki kisi aur berth par:** `#message` `Berth 17 is kept for ladies`. Aur kuch nahi.

**Khaali berth par:**

- Is berth ko class `mine`; ek hi par, pichhli se hate.
- `#ticket` number, kind, bay title: `Berth 12, Lower, Bay 2`.
- `#message` khaali.

Chuni berth par dobara tap use rakhta hai.

**Example.** Berth 12 ke `Lower` shabd par tap poori berth mark karta hai. Phir berth 4 par tap sirf message dikhata hai: mark aur ticket wahi.
