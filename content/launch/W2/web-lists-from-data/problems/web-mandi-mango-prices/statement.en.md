Trucks have been coming to the mandi since four in the morning, and every buyer wants to read the mango crates in a different order. **Write `script.js`** so that the list follows the select `Sort by`. The crates are in `CRATES`, in `data.js`, in the order they came. You cannot change that file.

**The list.** `#crates` has one `<li>` for each crate. Its text is the name, a space and the price, and the price is in a `<strong>`: `Kesar <strong>₹450</strong>`.

**The order.** The select has the id `order`. Its options and their values:

- `As they came` (`came`): the order of `CRATES`. It is chosen when the page opens.
- `Price, low to high` (`low`) and `Price, high to low` (`high`): by price, as a number.
- `Name` (`name`): from A to Z.

Crates with the **same price** stay in the order they came, in both price orders.

All nine crates are on the page at the start and after every choice. Each choice gives the same list whatever was chosen before it, so `As they came` also works after a sort.

**Example.** Kesar, Dasheri and Himsagar came in this order, and each costs `₹450`. They are listed as Kesar, Dasheri, Himsagar from low to high, and also from high to low.
