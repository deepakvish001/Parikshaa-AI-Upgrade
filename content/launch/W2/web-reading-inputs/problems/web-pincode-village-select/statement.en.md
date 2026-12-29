**Write `script.js`** so that the sender picks a district and then a village, and gets the pin code.

The page has `#district`, `#village` and the line `#address`. The locked `data.js` gives `PLACES`: for each district a list of places with `name` and `pin`. Two places may have the **same** pin.

**When the district changes**

- `#village` holds `Choose a village` and then the places of this district only, in `data.js` order.
- `Choose a village` is chosen again, and the select can be used.
- Back on `Choose a district`, `#village` holds only `Choose a village` and is `disabled`, as at the start.

**The line `#address`**

- When a place is chosen: name, district and pin, as `Dhom, Satara 412803`.
- Otherwise: `Choose a district and a village`. So the old address goes away when another district is chosen.

**Example.** `Satara` offers `Dhom`, `Panchgani`, `Bhilar` and `Mahabaleshwar`. Choose `Dhom`: `Dhom, Satara 412803`. Change to `Nashik`: `Choose a district and a village`.
