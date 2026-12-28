You are shifting rooms and want a goods tempo. You press a vehicle on the left, but the fare card always shows the Three-wheeler. **Change `booking.jsx`, `vehicle-picker.jsx` and `fare-card.jsx`** so that the buttons and the card always agree. The other files are fixed. Keep the texts, the classes, the ids and `aria-pressed`.

- **The card follows the buttons.** Press a vehicle: `#card-name`, `#card-load` and `#fare` are now about it. This works each time, not only the first.
- The fare is the vehicle's `fixed` charge plus `perKm` for each km.
- **The buttons follow the card.** The button **One size bigger** on the card chooses the next vehicle in `vehicles`. The card changes, and on the left that vehicle's button is now the pressed one. Exactly one button is pressed at any time.
- With the biggest vehicle, **One size bigger** is `disabled`.
- The distance you typed stays when the vehicle changes.

**Example.** The page opens with the Three-wheeler and 10 km: `₹270`. Press Mini truck: the card says `Mini truck`, `Carries up to 1000 kg` and `₹480`. Change the distance to 25: `₹750`.
