Asha aaj raat puja pandal me madad karti hai aur **ek** hi duty le sakti hai. Header, duty ka card aur uska badge, teeno use dikhate hain. **`script.js` likho** taaki teeno hamesha ek hi baat kahein.

Har card ek button `.slot` hai, jisme `data-place`, `data-time` aur `data-needs` hain. Aakhri wala batata hai ki kitne log aur chahiye (Asha ko gine bina).

**Ek click**

- Kisi card par: ab yahi uski duty hai. Pehle wali chhoot jaati hai.
- Apni duty ke card par, ya header ke `#drop` par: ab uski koi duty nahi.

**Page**

| | duty hai | duty nahi |
|---|---|---|
| `#chip` | `Gate, 4 pm to 6 pm` | `No duty yet` |
| `#summary` | `On duty at: Gate, from 4 pm to 6 pm` | `Pick a duty to get your badge` |
| `#drop` | dikhta hai | `hidden` |

- Uske card par `aria-pressed="true"` hai, baaki sab par `aria-pressed="false"`. Gate ke do cards do alag duties hain.
- Card ka `.need` kehta hai `Needs 2`. Uske apne card par ek kam, aur `Needs 0` ki jagah `Full`. Duty chhodne par purana number laut aata hai.

**Example.** Prasad counter ko 1 chahiye. Asha use leti hai, card kehta hai `Full`. Phir wo shoe stand par click karti hai, jise 3 chahiye: wo card kehta hai `Needs 2`, aur prasad counter phir `Needs 1`.
