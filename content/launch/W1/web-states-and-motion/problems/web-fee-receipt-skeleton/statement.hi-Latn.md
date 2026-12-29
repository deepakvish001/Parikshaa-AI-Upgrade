**`skeleton.css` likho** taaki load hote waqt receipt apne poore size ki ho, grey lines ke saath. HTML, script aur poori receipt ka look diya hai. Intezaar me `#receipt` par `aria-busy="true"`; phir script texts bharkar `"false"` karta hai.

**Jab `aria-busy` `"true"` ho,** har `.value`:

- background `rgb(221, 228, 217)`;
- apne text jitna ooncha: `24px`, par `#address` `48px` aur `#total` `40px`;
- `color: transparent`, kyunki purana text ho sakta hai;
- upar roshni ki patti: uska `::after`, `transform` se chalta, `@keyframes shine`, `1.5s` ek chakkar, bina ruke. Line `overflow: hidden` se kaate.

**`"false"` hone par** kuch nahi bachta: na grey, na shine, har text apne rang me.

**Kuch na uchhle.** Kainchi wali dashed line poori receipt ke ant par fixed hai. Neeche ka `#below` wahin se shuru ho, pehle bhi baad bhi, phone par bhi.

**Example.** Page chhah grey lines se khulta hai. "Let the office answer" dabao: receipt aa gayi, button nahi hila. "Ask for the next receipt": grey lines wapas, `₹18,450` nahi dikhta.
