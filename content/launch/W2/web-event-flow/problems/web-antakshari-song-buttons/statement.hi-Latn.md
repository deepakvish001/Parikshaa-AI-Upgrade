Light chali gayi hai, poora parivaar chhat par hai, aur antakshari shuru ho chuki hai. **`script.js` likho** taaki gaane par click karte hi wo page par sabko dikhe.

Page par chhe buttons `.song` hain. Har button me ek gol badge par akshar hai, gaane ka naam hai aur uski film. Yahi baatein button par bhi likhi hain: `data-song`, `data-film` aur `data-next`, yaani agla gaana kis akshar se shuru hoga. `index.html` ko aap badal nahi sakte.

**Gaane par click ke baad**

- Line `#now` batati hai ki kaunsa gaana hai, is roop me: `Now singing: Imli Ka Ped (Gaon No. 9). Next letter: D`
- Us button par `aria-pressed="true"` hai, aur baaki paanch par `aria-pressed="false"`. `style.css` ke rang isi ke hisaab se badalte hain.

**Click button me kahin bhi pade, farak nahi padta:** badge par, gaane ke naam par, film par ya unke paas ki khaali jagah par. Keyboard bhi chalta hai: button par `Enter` dabane se uska gaana chun liya jaata hai.

Chune hue gaane par click karne se kuch nahi badalta. Wo chuna hua hi rehta hai.

**Example.** Page `Pick the first song` ke saath khulta hai. `Imli Ka Ped` shabdon par click karo: upar wali line aa jaati hai, aur sirf usi button par nishaan hai. Phir `Dhaba 52` par click karo: line kehti hai `Now singing: Lassi & Ladaai (Dhaba 52). Next letter: I`, aur nishaan wahan pahunch gaya hai.
