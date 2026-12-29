**`panel.css` likho** taaki jis hisse me bhar rahe ho wo alag dikhe. Form aur rest look diya hai: teen panels `.panel` (`#from`, `#to`, `#parcel`), har ek me number `.step` aur help line `.help`.

**Jab tak focus panel ke andar kahin bhi hai:**

- panel ka border colour `rgb(31, 58, 104)` aur background `rgb(255, 255, 255)`, halki shadow ke saath;
- uske `.step` ka background `rgb(184, 50, 42)`;
- uski `.help` line dikhe. `base.css` me us par `visibility: hidden` hai, to jagah pehle se rakhi hai.

"Kahin bhi" matlab har field, address box, list, aur button "Read the scale", keyboard ya mouse se.

**Baaki panels** rest jaise. Tab unke fields me chale to panel lit rahe. Focus "Print the label" par jaaye, jo bahar hai, to koi panel lit nahi.

**Example.** "Your name" me click karo: panel 1 safed aur `We send the tracking number to this phone.` Do baar Tab: panel 1 shaant, panel 2 lit.
