Log ek anguthe se is metro page ko dabaate hain. Station ek doosre par chadhe hain, gate ka sirf text dabta hai, aur platform number daba hua hai. Sizes `style.css` me likhe hain, phir bhi browser unhe theek se nahi maanta. **`style.css` ke teen rule theek karo**, har ek me ek aur line se.

`display` batata hai ki box kaise chalta hai:

| Value | Jagah | Size |
|---|---|---|
| `inline` | line ke andar, shabd ki tarah | `width` aur `height` kuch nahi karte; upar-neeche ki padding jagah nahi leti |
| `block` | apni alag row, parent jitni chaudi | sab gina jaata hai |
| `inline-block` | line ke andar, shabd ki tarah | sab gina jaata hai |

`a` aur `span` tab tak `inline` hain jab tak tum kuch aur na kaho.

- **`.chip`** (station): saath-saath, aur line bharne par agli line me. Kam se kam `44px` ooncha, aur uski padding doosri lines par nahi chadhti.
- **`.exit`** (gate): poori row link hai, left kinare se right tak, kam se kam `44px` oonchi.
- **`.platform`**: theek `44px` by `44px` ka box, vaakya ke andar hi, number 12 par bhi.
- Help ke text wale links waise hi rehte hain.

**Show the Airport line** se ye sab aur aate hain. 320px par sideways scroll nahi hota.
