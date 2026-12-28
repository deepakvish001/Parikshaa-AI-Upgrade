College ka office fee receipt bhejne me thoda waqt leta hai. Jab tak wo aaye, kaagaz apne poore size ka hona chahiye, aur jahan text aayega wahan grey lines. **`skeleton.css` likho**; HTML, script aur poori receipt ka look diya hua hai. Intezaar ke waqt `#receipt` par `aria-busy="true"` hai; phir script texts bharti hai aur use `"false"` kar deti hai.

**Jab tak `aria-busy` `"true"` hai,** har `.value`:

- ka background `rgb(221, 228, 217)` hai;
- apne poore text jitna ooncha hai: `24px`, par `#address` `48px` aur `#total` `40px`;
- par `color: transparent` hai, kyunki wahan purana text ho sakta hai;
- ke upar roshni ki patti chalti hai: uska `::after`, `transform` se chalta hua, `@keyframes shine` ke saath, ek chakkar `1.5s` ka, bina ruke. Line use `overflow: hidden` se kaat deti hai.

**Jab wo `"false"` hai,** isme se kuch nahi bachta: na grey, na chamak, aur har text apne rang me.

**Kuch nahi uchhalta.** Kainchi wali dashed line wahin fixed hai jahan poori receipt khatam hoti hai. Uske neeche ka hissa, `#below`, theek wahin se shuru hota hai, pehle bhi aur baad me bhi, phone par bhi.

**Example.** Page chhe grey lines ke saath khulta hai. "Let the office answer" dabao: Asha Kulkarni ki receipt aa gayi, aur button hila nahi. "Ask for the next receipt" dabao: grey lines wapas, aur `₹18,450` nahi dikhta.
