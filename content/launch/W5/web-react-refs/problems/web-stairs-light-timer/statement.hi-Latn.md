Hostel apni seedhiyon par bijli bachana chahta hai. Har floor par ek light hai, ek switch, aur ek **Keep on** button us din ke liye jab koi almari upar le jaaye. Abhi light ek baar jal gayi to jalti hi rehti hai, aur koi ginta nahi. **`stair-light.jsx` badlo.** Baaki files fixed hain. Buttons ke naam, texts, classes aur ids waise hi rakho.

- **Switch.** Light turant jalti hai. Press ke `LIGHT_TIME` baad wo apne aap bujhti hai. Ye 1500 milliseconds hai aur `times.js` me likha hai.
- **Jalte hue switch.** Samay phir se shuru hota hai, isliye light **aakhri** press ke 1500 milliseconds baad bujhti hai.
- **Keep on.** Light jalti hai, pehle chahe andhera ho, aur ab apne aap nahi bujhti, pehle chahe jo dabaya ho. Switch ka agla press use phir wahi 1500 milliseconds deta hai.
- **`Presses: 0`** is floor ke switch ka har press ginta hai, turant, light jal rahi ho tab bhi. Keep on nahi gina jaata.
- Har floor apna kaam khud karta hai.

Buttons ke upar wali line `The light is on` ya `It is dark` kehti hai, jaise abhi.

**Example.** Ground floor ka switch dabao, aur 1 second baad phir se. Uske 1 second baad light abhi jal rahi hai, aur page kehta hai `Presses: 2`. Phir andhera ho jaata hai.
