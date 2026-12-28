Courier counter par clerk customer ko dekhta hai, phir screen ko, aur bhool jaata hai ki kaunsa hissa bhar raha tha. **`panel.css` likho** taaki jis hisse me wo kaam kar raha hai wo alag dikhe. Form aur uska rest wala roop diya hua hai: teen panels `.panel` (`#from`, `#to`, `#parcel`), har ek me number `.step` aur madad ki line `.help`.

**Jab tak focus panel ke andar kahin bhi hai:**

- panel ke border ka rang `rgb(31, 58, 104)` aur background `rgb(255, 255, 255)` hai, saath me tumhari pasand ki halki shadow;
- uske `.step` ka background `rgb(184, 50, 42)` hai;
- uski `.help` line dikhti hai. `base.css` me us par `visibility: hidden` hai, isliye uski jagah pehle se rakhi hui hai.

"Kahin bhi" matlab har field, address ka box, list, aur button "Read the scale", chahe keyboard se pahuncho ya mouse se.

**Baaki saare panels** rest jaise dikhte hain. Tab andar ek field se doosri par jaaye to panel chamakta rehta hai. Focus "Print the label" par jaaye, jo bahar hai, to koi panel nahi chamakta.

**Example.** "Your name" me click karo: panel 1 safed hota hai aur kehta hai `We send the tracking number to this phone.` Do baar Tab dabao: panel 1 phir shaant, aur panel 2 chamakta hai.
