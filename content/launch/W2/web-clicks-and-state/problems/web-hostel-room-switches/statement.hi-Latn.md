**`script.js` likho** taaki Room 214 ke chaaron switch chalein aur neeche ki line hamesha sahi rahe. Switch: `Fan`, `Tube light`, `Laptop`, `Night lamp`.

Har switch button `.switch` hai. `aria-pressed` batata hai on hai ya nahi: `"true"` on, `"false"` off. `style.css` isi se kamra banata hai. `data-watts` me watt.

**Switch par click**

- Off wala on, on wala off. Baaki wahi.
- Button ka naam wahi rehta hai.

**`#power` line**

- Jo on hain unke watt jodti hai: `75 W in use`.
- Sab off ho to `0 W in use`.

Page khulte hi night lamp **pehle se on** hai, aur `#power` `5 W in use` kehta hai.

**Example.** Fan 70 watt, night lamp 5. `Fan` click: `75 W in use`. Dobara: `5 W in use`.
