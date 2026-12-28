Hostel ke Room 214 me chaar switch hain: `Fan`, `Tube light`, `Laptop` aur `Night lamp`. **`script.js` likho** taaki switch kaam karein aur neeche ki line hamesha sahi rahe.

Har switch ek button hai jiski class `.switch` hai. Uska attribute `aria-pressed` batata hai ki wo on hai ya nahi: `"true"` yaani on, `"false"` yaani off. Kamre ki drawing isi attribute ke hisaab se badalti hai, ye kaam `style.css` karta hai. Attribute `data-watts` me likha hai ki us cheez ko kitne watt chahiye.

**Switch par click**

- Jo switch off hai wo on ho jaata hai, aur jo on hai wo off. Baaki saare switch jaise hain waise hi rehte hain.
- Button par likha naam wahi rehta hai: `Fan` on ho ya off, wo `Fan` hi hai.

**Line `#power`**

- Ye un sab cheezon ke watt jodti hai jo on hain, jaise `75 W in use`.
- Sab kuch off ho to ye kehti hai `0 W in use`.

Dhyaan do: page khulte hi night lamp **pehle se on** hai, aur `#power` kehta hai `5 W in use`.

**Example.** Fan ko 70 watt chahiye aur night lamp ko 5. `Fan` par click karo: wo on hai, aur `#power` kehta hai `75 W in use`. `Fan` par phir click karo: wo off hai, aur line kehti hai `5 W in use`.
