Mela ke page par jis stall me kisi ko dilchaspi ho wo thoda aage aana chahiye, par page uchhalna nahi chahiye. **`lift.css` likho**; HTML aur rest wala roop diya hua hai. Har `.stall` me ek link `.see` hai, "See the stall". Upar ke chaar naam taiyaar hain: kisi ko dabao to focus us stall ke link par jaata hai.

**Rest me** stall apni jagah khada hai, aur uska `.see` link nahi dikhta: `opacity: 0`.

**Jab mouse stall ke upar ho, ya uske andar ke link par focus ho:**

- wo stall `8px` upar khada hota hai, `transform` se khisak kar;
- uska `.see` link dikhta hai, `opacity: 1` ke saath;
- baaki stalls waise hi rehte hain.

**Badlaav aaram se hota hai**, upar jaate waqt bhi aur wapas aate waqt bhi:

- stall ka `transform` aur link ki `opacity`, dono `0.3s` lete hain, bina delay ke;
- `transform` aur `opacity` ke alawa kuch bhi transition me nahi hai.

**Aur kuch nahi hilta.** Stalls ki row ki oonchai wahi rehti hai, aur neeche ka text apni jagah rehta hai. Link na dikhe tab bhi apni jagah leta hai, aur Tab chaaron links tak pahunchta hai.

**Example.** "Hina's bangles" naam dabao: wo stall `8px` uthta hai aur uska link dikhta hai. Ab Tab dabao: wo wapas neeche aata hai, aur "Clay and kiln" uthta hai.
