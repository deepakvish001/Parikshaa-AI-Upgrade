Meena changes her prices all day, sometimes with a thumb, sometimes with a keyboard. **Write the component `PriceTag` in `price-tag.jsx`.** The other files are fixed. A tag gets `name`, `price` and `onSave`.

- **Closed**, the tag is a button with the name and the price: `Tomatoes ₹40`. A press opens it.
- **Open**, it has a field labelled `New price of Tomatoes`, with the price and the caret in it, and a button **Cancel**.
- **Enter** saves, and so does **leaving the field**, by Tab or by a press elsewhere. Tab goes on to the next tag, past Cancel.
- **Escape** and **Cancel** close the tag without saving.
- To save, call `onSave` once with the new price as a number. For an unchanged price, only close the tag.
- After Enter, Escape or Cancel the focus is on the tag's button again.
- Allowed are whole numbers from 1 to 999. Anything else is **refused**: nothing is saved, the field stays open with what was typed, and the tag says `Only whole rupees, 1 to 999`.

Each tag works on its own. `style.css` has the classes `price` and `refused` ready.

**Example.** Press `Tomatoes ₹40`, type `99`, press Escape: `Tomatoes ₹40`. Press `Onions ₹30`, type `35`, press Tab: `Onions ₹35`, and below the tags `Prices saved: 1`.
