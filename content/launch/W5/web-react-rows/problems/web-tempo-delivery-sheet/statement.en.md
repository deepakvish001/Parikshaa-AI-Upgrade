A tempo driver drops boxes at shops, collects money and types remarks on his sheet. **Finish the component `DeliverySheet` in `delivery-sheet.jsx`.** The other files are fixed. You get the list `stops`. Each stop has a `shop` and its `parcels`, and `price` is for one box.

In the body (`tbody`) **each stop is two rows**, one under the other:

1. A row with the class `stop`: the shop, all its boxes (`6`), the money to collect (`₹2100`) and the field `<Remark />`, as now.
2. A row with the class `parcels`, with one cell across the table. In it is a `<ul>` with an `<li>` for each parcel: `Soap, 4 boxes`, `Sugar, 1 box`. When a stop has no parcels there is no list, and the cell says `Only a visit`. Its first row shows `0` and `₹0`.

The foot (`tfoot`) has one row: `Total`, a cell with the id `all-boxes` and a cell with the id `all-money` (`₹4530`), over all the stops now on the sheet.

The two buttons turn the route round and take the first stop off. **What the driver typed stays with its shop**, wherever that shop now stands.

**Example.** Type `Gate closed` for Verma Store and turn the route round. Verma Store is now last, and `Gate closed` is still in its field.
