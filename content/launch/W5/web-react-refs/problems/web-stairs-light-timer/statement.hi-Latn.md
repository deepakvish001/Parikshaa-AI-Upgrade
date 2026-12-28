Hostel apni seedhiyon par bijli bachana chahta hai. Har floor par ek light hai, ek switch, aur ek **Keep on** button. Abhi light ek baar jal gayi to jalti hi rehti hai, aur koi ginta nahi. **`stair-light.jsx` badlo.** Baaki files fixed hain. Buttons ke naam, texts, classes aur ids waise hi rakho.

- **Switch.** Light turant jalti hai. Press ke `LIGHT_TIME` baad wo apne aap bujhti hai. Ye 10 seconds hai, `times.js` se.
- **Jalte hue switch.** Samay phir se shuru hota hai, isliye light **aakhri** press ke 10 seconds baad bujhti hai.
- **Keep on.** Light jalti hai aur ab apne aap nahi bujhti, pehle chahe jo dabaya ho. Switch ka agla press use phir wahi 10 seconds deta hai.
- **`Presses: 0`** is floor ke switch ka har press ginta hai, turant, light jal rahi ho tab bhi. Keep on nahi gina jaata.
- Har floor apna kaam khud karta hai.

Buttons ke upar wali line `The light is on` ya `It is dark` kehti hai, jaise abhi.

Button **4 seconds later** (`time.js`, read-only) page ki ghadi aage badhata hai, taaki kisi ko rukna na pade.

**Example.** Ground floor ka switch dabao, aur 8 seconds baad phir se. 12 seconds par light abhi jal rahi hai, aur page kehta hai `Presses: 2`. 18 seconds par andhera ho jaata hai.
