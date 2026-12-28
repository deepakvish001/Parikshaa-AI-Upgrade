Hostel ka parcel room bhara hua hai. **`script.js` likho** taaki parcels block ke hisaab se dikhein aur `Student name` field (`#search`) unhe filter kare. Parcels `data.js` ke `PARCELS` me hain, jis order me wo aaye (file fixed hai).

**Ek block.** `#blocks` me har block ka ek `<section>` hai, A se Z tak. Usme:

- Ek `<h2>`, naam aur parcels ki ginti ke saath: `Ganga, 3 parcels`, ya `Betwa, 1 parcel`.
- Ek `<p>`, sabke weight ke jod ke saath: `0.6 kg`.
- Har parcel ka ek `<li>`, aane ke order me: `Rohan Das 2.0 kg`.

Har weight me theek ek decimal hota hai.

**Search.** Parcel tab match karta hai jab student ke naam me wo text ho. Bade akshar aur bahar ke spaces se farak nahi padta, aur khaali search sabse match karta hai. Page har key ke saath badalta hai.

- Ginti aur weight sirf unke hain **jo dikh rahe hain**.
- Bina match wala block page par hota hi nahi.
- Kuch bhi match na ho to `#message` kehta hai `No parcel for "zoya"`: text jaisa type hua, bahar ke spaces hata kar, aur hamesha saada text, `<i>Asha</i>` ke liye bhi. Warna `#message` khaali hai.

**Example.** `meera` ke liye do blocks hain: `Ganga, 1 parcel`, `0.2 kg` ke saath, aur `Kaveri, 1 parcel`, `0.1 kg` ke saath.
