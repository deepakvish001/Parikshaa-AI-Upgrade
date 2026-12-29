**`script.js` likho** taaki bus route ka button uske stops khole aur band kare.

Har route card `.route` hai, jisme button `.toggle` aur list `.stops`, har stop ka ek `li`. `hidden` wala element nahi dikhta.

**Shuru me** route 12 aur 41 band, route 27 **khula**. HTML pehle se sahi hai.

**Band route ke button par click**

- List `hidden` na rahe.
- Button par `aria-expanded="true"` aur text `Hide stops`.

**Khule route ke button par click**

- List phir `hidden`.
- Button par `aria-expanded="false"` aur stops ki ginti: `Show 6 stops`, us list ke `li` se.

Har route alag chalta hai, to do ya teeno saath khule ho sakte hain.

**Example.** Route 12 me 6 stops, button `Show 6 stops`; click se dikhte hain aur `Hide stops`. Route 27 shuru se khula, 4 stops; pehla click band karta hai aur button `Show 4 stops`.
