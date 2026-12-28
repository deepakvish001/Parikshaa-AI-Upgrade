Rakhi ke envelope par sahi pin code chahiye. Bhejne wala pehle district chunta hai, phir uska koi gaon ya shehar. **`script.js` likho.**

Page par do selects hain, `#district` (District) aur `#village` (Village or town), aur envelope par line `#address`. Locked file `data.js` tumhe `PLACES` deti hai: har district ke liye jagahon ki list, `name` aur `pin` ke saath. Do jagahon ka pin code **ek hi** ho sakta hai.

**Jab district badle**

- `#village` me `Choose a village` hai aur uske baad sirf isi district ki jagahein, `data.js` ke order me.
- `Choose a village` phir se chuna hua hai, aur select istemaal ho sakta hai.
- Bhejne wala wapas `Choose a district` par jaye to `#village` me sirf `Choose a village` hai aur wo `disabled` hai, jaise shuru me tha.

**Line `#address`**

- Jab koi jagah chuni ho: uska naam, district aur pin code, jaise `Dhom, Satara 412803`.
- Baaki har haalat me: `Choose a district and a village`. Yaani doosra district chunte hi purana address bhi hat jaata hai.

**Example.** Bhejne wala `Satara` chunta hai, aur `#village` me `Dhom`, `Panchgani`, `Bhilar` aur `Mahabaleshwar` milte hain. Wo `Dhom` chunta hai: envelope par `Dhom, Satara 412803` aata hai. Wo district badalkar `Nashik` karta hai: envelope kehta hai `Choose a district and a village`.
