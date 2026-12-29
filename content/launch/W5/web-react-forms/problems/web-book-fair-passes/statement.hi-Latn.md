**`pass-desk.jsx` me component `PassDesk` ko chalao**: ek form jo book fair ke har visitor ka pass banata hai aur turant phir taiyaar ho jaata hai. Baaki files fixed hain. Labels aur ids `passes` aur `count` waise hi rakho.

- **Pehli values.** Visitor khaali hai, City `Nagpur` hai, Day `Saturday` hai. Teeno badle ja sakte hain.
- **Make the pass** list `#passes` ke aakhir me ek pass jodta hai: class `pass` wala ek `li`, jiska text aisa hai: `Asha, Nagpur, Saturday`. Text field me **Enter** bhi wahi karta hai jo button.
- Form bhejne par page dobara load nahi hona chahiye.
- **Agle ke liye taiyaar.** Har pass ke baad teeno fields apni pehli values par hain, aur focus field Visitor me hai.
- Visitor `required` hai, jaisa starter me hai: naam khaali ho to pass nahi banta.
- **Reset** fields ko pehli values par le jaata hai. Passes bane rehte hain.
- `#count` kehta hai `No passes yet`, `1 pass`, `2 passes` aur aage bhi aise hi.

**Example.** Visitor me `Asha` likho aur **Make the pass** dabao. List me `Asha, Nagpur, Saturday` dikhta hai, count `1 pass` kehta hai, aur tum seedha agla naam likh sakte ho.
