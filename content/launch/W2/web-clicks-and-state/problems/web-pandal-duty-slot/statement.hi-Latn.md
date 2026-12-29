**`script.js` likho** taaki header, duty card aur badge hamesha ek baat kahein. Asha **ek** duty le sakti hai.

Har card button `.slot` hai, `data-place`, `data-time`, `data-needs` ke saath. Aakhri wala batata hai ki kitne log aur chahiye (Asha ke bina).

**Click**

- Card par: ab yahi duty. Pehli chhoot gayi.
- Apni duty ke card par, ya header ke `#drop` par: koi duty nahi.

**Page**

| | duty hai | nahi |
|---|---|---|
| `#chip` | `Gate, 4 pm to 6 pm` | `No duty yet` |
| `#summary` | `On duty at: Gate, from 4 pm to 6 pm` | `Pick a duty to get your badge` |
| `#drop` | dikhta hai | `hidden` |

- Uske card par `aria-pressed="true"`, baaki par `aria-pressed="false"`. Gate ke do cards alag duties hain.
- `.need` `Needs 2` kehta hai. Uske card par ek kam, `Needs 0` ki jagah `Full`. Duty chhodne par purana number wapas.

**Example.** Prasad counter ko 1 chahiye. Wo leti hai: `Full`. Phir shoe stand (3 chahiye) click karti hai: `Needs 2`, aur prasad counter phir `Needs 1`.
