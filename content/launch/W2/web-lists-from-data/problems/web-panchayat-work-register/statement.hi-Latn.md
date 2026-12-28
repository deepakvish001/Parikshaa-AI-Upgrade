Pipalgaon ki panchayat sabko dikhati hai ki paisa kahan gaya. **`script.js` likho** taaki table me `Year` me chune hue year ke kaam dikhein, unke total ke saath. Kaam `data.js` ke `WORKS` me hain; us file ko tum badal nahi sakte. Har kaam aisa dikhta hai: `{ date: "2026-08-05", name: "Road repair, school to temple", amount: 125000 }`.

**Rows.** `#works` table ki body hai. Usme chune hue year ke har kaam ka ek `<tr>` hai, `WORKS` ke order me, aur har ek me teen `<td>`:

- Date: din, English ka chhota month, year, jaise `5 Aug 2026`. Kisi bhi time zone me baithe insaan ko wahi date dikhti hai.
- Naam, bilkul data jaisa, chahe usme `&` ya `<…>` ho.
- Amount, `₹` aur Indian commas ke saath, jaise `₹850`, `₹1,25,000` ya `₹1,02,50,000`.

**Total.** `#total` me dikh rahe amounts ka jod hai, usi tareeke se likha hua.

**Bina kaam wala year.** Table me koi row nahi, `#note` kehta hai `No work in this year` aur `#total` kehta hai `₹0`. Baaki har year me `#note` khaali hai.

Page khulte hi sahi hota hai (`2026` chuna hua hai) aur year ke har badlaav ke baad bhi.

**Example.** `2023` me ek row hai, `9 Nov 2023`, `Pond cleaning`, `₹60,000`, aur total `₹60,000` hai.
