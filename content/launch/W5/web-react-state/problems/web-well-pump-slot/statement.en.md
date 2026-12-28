The whole village books water from one pump, on one shared tablet. When Kishan opens the pump, the booking form should come. Today the page breaks instead. **Repair `pump-slot.jsx`.** The other files are fixed. Keep the labels, the button **Field details** and the id `cost`.

- While `isOpen` is false, only the text `The pump is closed` is there. When it is true, the form is there.
- `#cost` says what the chosen hours cost: `To pay: ₹80` for 2 hours.
- **Field details** opens and folds the part with **Crop** and **Meter reading now**. It is folded at the start. Folded, its fields are gone from the page.
- **Your name**, **Hours of water** and **Crop** keep what was put in, when the part is folded and also when the pump is closed. A part that was open is open again after the pump opens.
- **Meter reading now** is different. The meter runs on, so an old reading is worth nothing. The field is blank each time it comes back, after folding and after the pump was closed. Typing in other fields does not empty it.

**Example.** Open the pump, press Field details, type `Wheat` as the crop and `482` as the reading. Press Field details twice: the crop is `Wheat`, the reading is blank.
