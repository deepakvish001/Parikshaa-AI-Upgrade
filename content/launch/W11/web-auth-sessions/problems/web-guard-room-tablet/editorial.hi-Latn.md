## Idea

Bhoola hua login ek khula darwaza hai, aur jo bhool gaya wo use band karne wapas nahi aayega. Isliye server use band karta hai, apni ghadi se.

Ek limit kaafi nahi hai. **Bina use ke** wali limit us tablet ko bachati hai jo koi table par chhod gaya. Par jis chor ne id copy ki hai, wo use har kuch minute me use karta hai, aur uske liye yeh limit kabhi aati hi nahi. **Har haal me** wali limit tab bhi session ko khatam karti hai. Isliye churayi hui id zyada se zyada 12 hours kaam ki hai.

## Ek-ek kadam

**1. Login par do time likho.** `startedAt` phir kabhi nahi badalta, `usedAt` aage badhta hai. Limits bhi saath me rakho, to baad me do tarah ke login ke liye alag `if` nahi chahiye:

```js
sessions.set(id, { badge, limits, startedAt: now(), usedAt: now() });
```

**2. Pehle dekho, phir use gino.** Saari baat is order ki hai. Agar dekhne se pehle `usedAt` set kar diya, to der se aayi request session ko jaga deti hai, aur agli request andar aa jaati hai.

**3. Theek limit par.** "30 minutes ke baad khatam" ka matlab hai `>=`. Aisa sentence do baar padho: usse ek character tay hota hai.

**4. Jo khatam hua use hatao.** Phir code me baad ka koi badlaav use wapas nahi la sakta.

**5. Cookie sirf suvidha hai.** `Max-Age` na ho to zyadatar browsers band hote hi use hata dete hain, aur shared tablet par yahi sahi hai. Wo ho to phone raat bhar logged in rehta hai. Par safety ka faisla browser nahi karta: copy ki hui id koi bhi program bhej sakta hai, bina kisi date ke.

## Aam galtiyan

- **Sirf cookie par `maxAge`.** Browser me test karo to kaam poora lagta hai.
- **Lamba login jiska server par koi end nahi**, "kyunki person ne khud maanga tha".
- **Aisa page jo har minute news poochta hai.** Uski har request ek use hai, isliye bhoola hua tablet kabhi khaali gina hi nahi jaata. Asli server aisi requests ko nahi ginta.

Kaam par `express-session` me `rolling: true` hai, jo har use ke saath end ko aage badhata hai. Har haal me wali limit aap khud jodte ho. Asli server beech-beech me store ki safai bhi karta hai, kyunki bhoole hue session ki id shayad kabhi wapas na aaye.

## Poora solution

[[code-tabs]]
