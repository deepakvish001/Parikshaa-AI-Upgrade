**Write `script.js`** so that the list of mango crates follows the select `Sort by`. The crates are in `CRATES`, in `data.js`, in the order they came. You cannot change that file.

**List.** `#crates` has one `<li>` per crate: name, a space and the price in a `<strong>`: `Kesar <strong>₹450</strong>`.

**Order.** The select has id `order`. Options and values:

- `As they came` (`came`): the order of `CRATES`. Chosen when the page opens.
- `Price, low to high` (`low`) and `Price, high to low` (`high`): by price, as a number.
- `Name` (`name`): from A to Z.

Crates with the **same price** stay in the order they came, in both price orders.

All nine crates are on the page at the start and after every choice. Each choice gives the same list whatever was chosen before, so `As they came` also works after a sort.

**Example.** Kesar, Dasheri and Himsagar came in this order and each costs `₹450`. They are listed as Kesar, Dasheri, Himsagar from low to high, and also from high to low.
