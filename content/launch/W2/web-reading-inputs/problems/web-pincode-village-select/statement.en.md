A rakhi envelope needs the right pin code. The sender chooses a district first, and then one of its villages or towns. **Write `script.js`.**

The page has two selects, `#district` (District) and `#village` (Village or town), and the line `#address` on the envelope. The locked file `data.js` gives you `PLACES`: for each district a list of places with `name` and `pin`. Two places may have the **same** pin code.

**When the district changes**

- `#village` holds `Choose a village` and after it the places of this district only, in the order of `data.js`.
- `Choose a village` is the chosen one again, and the select can be used.
- If the sender goes back to `Choose a district`, `#village` holds only `Choose a village` and is `disabled`, as at the start.

**The line `#address`**

- When a place is chosen: its name, the district and the pin code, as `Dhom, Satara 412803`.
- In every other case: `Choose a district and a village`. So the old address also goes away as soon as another district is chosen.

**Example.** The sender chooses `Satara`, and `#village` offers `Dhom`, `Panchgani`, `Bhilar` and `Mahabaleshwar`. They choose `Dhom`: the envelope says `Dhom, Satara 412803`. They change the district to `Nashik`: the envelope says `Choose a district and a village`.
