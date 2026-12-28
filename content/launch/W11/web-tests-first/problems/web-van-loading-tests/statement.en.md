`load.js` decides which parcels go with the evening van from Madurai and which wait for the morning. It is given and right. `loadVan(parcels)` takes a list such as `[{ id: "P1", kilos: 40 }, { id: "P2", kilos: 12 }]`, with whole kilos, and gives exactly `{ goes: ["P1", "P2"], waits: [] }`.

**Its rules**

- It tries the parcels one by one, in the order of the list.
- A parcel goes if the van then holds **at most 5 parcels** and **at most 100 kilos**. Otherwise it waits.
- After a parcel that waits, the next ones are still tried: a lighter one may go.
- A parcel that alone is over 100 kilos always waits, also when the van is empty.
- Both lists hold ids, in the order of `parcels`. Both are always there, also when they are empty and on a day without parcels.

**Finish `load-test.js`.** A loop makes one test out of each line of the list `cases`. One line is there. Add lines until every rule above is held.

**How your tests are checked.** They must be green with every `load.js` that keeps the rules, however it is written. With each copy that has **one bug**, for example a van that takes a sixth parcel, at least one test must be red.
