Coimbatore ka booking counter parcel tolta hai aur price batata hai. `booking.js` me chaar chhote functions hain, aur `book`, jo unhe jodta hai. Code sahi hai. **`booking-test.js` likho** taaki wo har sahi `booking.js` par green ho, aur inme se koi rule toote to red, chahe chhote function me toote ya us tarike me jisse `book` unhe jodta hai.

| Call | Kya deta hai |
|---|---|
| `chargedKilos(grams)` | Poore kilo; kilo ka hissa bhi poora kilo gina jaata hai: 2000 par 2, 2001 par 3 |
| `zoneOf(from, to)` | `"near"` jab PIN codes ke pehle **do** digits ek jaise hon, warna `"far"` |
| `charge(kilos, zone)` | Rupaye. Near: pehle kilo ke 40, har agle ke 15. Far: 70 aur 30 |
| `labelsFor(kilos, fragile)` | Ek list: naazuk hai to `"FRAGILE"`, 20 kilo se zyada hai to `"TWO PEOPLE"` |
| `book({from, to, grams, fragile})` | Ek object jisme `zone`, `kilos` (charge hone wale kilo), `rupees` (unhi kilo ka charge) aur `labels` hain |

`grams` 0 se bada poora number nahi hai to `book` aisa error throw karta hai jiska `code` `"BAD_WEIGHT"` hai. `fragile` chhoda ja sakta hai: tab parcel naazuk nahi hai.

**Inka waada nahi hai:** labels ka order, error ke shabd, aur ye ki booking me koi aur field nahi hogi.

Saare tests green hon to `node booking-test.js` exit code 0 se khatam hota hai. Checks tumhari file ko `booking.js` ki doosri copies ke saath chalate hain: sahi copies, jinme se ek alag tarike se likhi hai, aur aisi copies jinme ek bug hai. `node:test` aur `node:assert/strict` use karo.

Example: `"641001"` se `"641601"` tak 3400 grams `near` hai, 4 kilo, 85 rupaye, aur koi label nahi.
