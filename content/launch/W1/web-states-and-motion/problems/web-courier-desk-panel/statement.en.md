**Write `panel.css`** so that the part being filled in stands out. The form and its look at rest are given: three panels `.panel` (`#from`, `#to`, `#parcel`), each with a number `.step` and a help line `.help`.

**While the focus is anywhere inside a panel:**

- the panel's border colour is `rgb(31, 58, 104)` and its background `rgb(255, 255, 255)`, with a soft shadow of your choice;
- its `.step` has the background `rgb(184, 50, 42)`;
- its `.help` line is seen. In `base.css` it has `visibility: hidden`, so its place is kept.

"Anywhere" means every field, the address box, the list, and the button "Read the scale", by keyboard or mouse.

**All other panels** look as at rest. A panel stays lit while Tab moves between its fields. When the focus goes to "Print the label", which is outside, no panel is lit.

**Example.** Click in "Your name": panel 1 turns white and says `We send the tracking number to this phone.` Press Tab twice: panel 1 is quiet again, and panel 2 is lit.
