Ek chhote shehar ke bus page par teen route hain. **`script.js` likho** taaki route ka button usi route ke stops khole aur band kare.

Har route ek card hai jiski class `.route` hai. Usme ek button `.toggle` hai aur ek list `.stops`, jisme har stop ke liye ek `li` hai. Jis element par attribute `hidden` ho wo dikhta nahi.

**Page khulte hi** route 12 aur 41 band hain aur route 27 **khula** hai. HTML iske liye pehle se sahi hai.

**Band route ke button par click**

- List ab `hidden` nahi rehti.
- Button par `aria-expanded="true"` hota hai aur wo kehta hai `Hide stops`.

**Khule route ke button par click**

- List phir `hidden` ho jaati hai.
- Button par `aria-expanded="false"` hota hai aur wo batata hai ki kitne stops hain: `Show 6 stops`, us list ke `li` ki ginti ke saath.

Har route akela kaam karta hai. Click se baaki cards me kuch nahi badalta, isliye do ya teeno ek saath khule ho sakte hain.

**Example.** Route 12 me 6 stops hain. Uska button kehta hai `Show 6 stops`. Click karne par wo dikhte hain, aur button kehta hai `Hide stops`. Route 27 shuru se khula hai aur usme 4 stops hain, isliye pehla click use band karta hai, aur uska button kehta hai `Show 4 stops`.
