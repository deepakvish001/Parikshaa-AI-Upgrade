At a courier counter the clerk looks at the customer, then back at the screen, and forgets which part of the form comes next. **Write `panel.css`** so that the part in work stands out. The form and its look at rest are given: three panels `.panel` (`#from`, `#to`, `#parcel`), each with a number `.step` and a help line `.help`.

**While the focus is anywhere inside a panel:**

- the panel's border colour is `rgb(31, 58, 104)` and its background `rgb(255, 255, 255)`, with a soft shadow of your choice;
- its `.step` has the background `rgb(184, 50, 42)`;
- its `.help` line is seen. In `base.css` it has `visibility: hidden`, so its place is already kept.

"Anywhere" means every field, the address box, the list, and the button "Read the scale", reached by keyboard or by mouse.

**All other panels** look as they do at rest. The panel stays lit while Tab moves from field to field inside it. When the focus goes to "Print the label", which is outside, no panel is lit.

**Example.** Click in "Your name": panel 1 turns white and says `We send the tracking number to this phone.` Press Tab twice: panel 1 is quiet again, and panel 2 is lit.
