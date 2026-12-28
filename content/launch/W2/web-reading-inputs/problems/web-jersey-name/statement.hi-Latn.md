Gully cricket team ki nayi jersey ban rahi hai, aur har player print hone se pehle peeche apna naam dekhna chahta hai. **`script.js` likho** taaki player ke type karte-karte hi jersey par naam dikhe.

Page par ek text field hai, `#name-field` (Name on the jersey), aur jersey ke peeche ek line hai, `#back-name`. `script.js` dono ko pehle hi dhoondh chuka hai. Kisi bhi pal field me jo text hai, wo `field.value` hai.

**Jersey par kya dikhe**

- `#back-name` naam waisa hi dikhata hai jaisa type hua: `Asha` rehta hai `Asha`, aur `M S Rao` ke beech ke spaces bane rehte hain.
- Pehle akshar se pehle aur aakhri akshar ke baad ke spaces naam ka hissa nahi hain.
- Field khaali ho, ya usme sirf spaces hon, to `#back-name` kehta hai `YOUR NAME`. Page khulte waqt bhi wo yahi kehta hai; ye text HTML me pehle se hai.

**Kab**

Jersey **har key** ke saath badalti hai, jab player abhi field me hi hai. Koi button nahi hai, aur Enter dabana zaroori nahi. Har badlaav ke baad wo phir sahi hoti hai, akshar mitaane par bhi.

**Example.** Koi `Ravi` type karta hai. Jersey par `R` aata hai, phir `Ra`, `Rav` aur `Ravi`. Wo field khaali karta hai, aur jersey phir kehti hai `YOUR NAME`.
