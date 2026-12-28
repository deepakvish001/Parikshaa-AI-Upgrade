Workshop ki canteen me log ek thali aur kuch extras chunte hain, aur rasoiye ko daam ke saath ek saaf line chahiye. **`script.js` likho** taaki order aur total hamesha wahi batayen jo chuna gaya hai.

Page par ek `form` hai, do groups ke saath. Teen thaliyon me se ek hamesha chuni hoti hai. Chaar extras me se ek bhi nahi, kuch, ya saare chune ja sakte hain. Har `input` ka naam `value` me hai aur rupaye me daam `data-price` me:

- `Veg thali` 70, `Paneer thali` 95, `Egg thali` 85
- `Papad` 5, `Curd` 15, `Buttermilk` 12, `Gulab jamun` 20

**Kya dikhana hai**

- `#order` me pehle thali aur phir extras hain, beech me ` + ` ke saath: `Veg thali + Papad + Curd`. Extras page ke order me hote hain, clicks ke order me **nahi**. Extras na hon to sirf thali: `Veg thali`.
- `#total` me sabka daam milakar hai: `₹90`.

**Kab**

- Dono **page khulte hi** sahi hain: `Paneer thali` aur `Papad` HTML me pehle se chune hue hain.
- Uske baad wo har choice ke saath badalte hain, mouse se ho ya keyboard se, aur tab bhi jab koi extra wapas hataya jaye.

**Example.** Page `Paneer thali + Papad` aur `₹100` ke saath khulta hai. Koi Curd par tick karta hai: `Paneer thali + Papad + Curd` aur `₹115`.
