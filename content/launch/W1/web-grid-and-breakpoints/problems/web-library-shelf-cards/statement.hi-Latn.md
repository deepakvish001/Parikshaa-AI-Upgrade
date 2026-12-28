Satara ki town library apni kitaabein ek page par dikhati hai. Kuch notes chhote hain, kuch bahut lambe, isliye copies aur shelf number wali lines upar-neeche koodti hain. **`style.css` me shelves aur cards ka layout likho.** HTML pakka hai: do lists `.shelf`, aur har `.book` me ek cover, ek `h3`, ek `.note` aur ek `.foot`.

**Shelf**

- `640px` se kam par cards ek column me hain. `640px` se 3 barabar columns hain, jo shelf ko bharte hain.
- Do cards ke beech `20px` jagah hai, side me bhi aur neeche bhi.

**Card**

- Ek row ke cards barabar oonche hain.
- `.foot` apne card me sabse neeche hai, card ki apni padding ke theek upar. Isliye ek row ki saari foot lines ek seedh me hain.
- Cover, title aur note upar saath rehte hain. Khaali jagah sirf note aur foot ke beech aati hai.
- Foot kabhi note ko nahi dhakta.
- Phone par card sirf apne content jitna ooncha hai.

Page 320 px aur usse badi width par kabhi sideways scroll nahi karta.

**Example:** 1024 px par apni row me sabse lamba note "Monsoon Kitchen" ka hai. Uske paas wala "The Well at Kalwadi" utna hi ooncha hai, aur "2 copies left" aur "1 copy left" ek seedh me hain.
