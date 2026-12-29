**`script.js` likho** taaki parcels block ke hisaab se dikhein aur `Student name` (`#search`) filter kare. `data.js` ke `PARCELS` me, aane ke order me (fixed).

**Block.** `#blocks` me har block ka `<section>`, A se Z. Usme:

- `<h2>` naam aur ginti: `Ganga, 3 parcels`, ya `Betwa, 1 parcel`.
- Ek `<p>` total weight: `0.6 kg`.
- Har parcel ka `<li>`, aane ke order me: `Rohan Das 2.0 kg`.

Har weight me theek ek decimal.

**Search.** Student naam me text ho to match. Capitals aur bahar ke spaces maayne nahi; khaali search sab. Har key par update.

- Ginti aur weight sirf **dikh rahe** parcels ke.
- Bina match wala block page par nahi.
- Kuch match na ho to `#message` `No parcel for "zoya"`: typed text, bahar ke spaces bina, hamesha saada text, `<i>Asha</i>` bhi. Warna `#message` khaali.

**Example.** `meera`: do blocks, `Ganga, 1 parcel` `0.2 kg`, aur `Kaveri, 1 parcel` `0.1 kg`.
