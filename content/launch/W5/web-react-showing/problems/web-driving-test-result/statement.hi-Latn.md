Driving test office me log apna token number dabaate hain, aur tray me ek slip aati hai. Slip sirf ek insaan ke liye sahi hai. **`result-slip.jsx` me component `ResultSlip` ko aise badlo ki wo sabke liye sahi ho, aur tab bhi jab koi na ho.** Uske aas-paas ka page, `test-office.jsx`, diya hua hai.

`ResultSlip` ko ek prop milta hai, `candidate`. Wo `{ name: "Farida", came: true, marks: 17 }` jaisa object hai, ya `null` jab koi chuna nahi gaya.

- **Koi nahi:** tray me kuch bhi nahi aata, khaali slip bhi nahi. Baaki page rehta hai. Component `null` return kar sakta hai, aur tab React uske liye kuch nahi banata.
- **`came` false hai:** slip par `name` hai, aur line `result` me `Absent`. Line `marks` nahi hai.
- **`came` true hai:** slip par `name` hai, `marks` jaise `17 of 20`, aur line `result` me `Passed` ya `Failed`. **12 marks ya zyada** par pass. Koi aakar 0 marks bhi la sakta hai.

`slip`, `name`, `marks` aur `result` file ki classes hain. Unhe waise hi rakho.

Abhi **Clear the tray** se poora page khaali ho jaata hai. Dabakar dekho.

**Example.** Token 14 Joseph ka hai, jo aaya nahi: uski slip par `Joseph` aur `Absent` hai. Token 15 Farida ka hai: `Farida`, `17 of 20`, `Passed`.
