Har shaam Raju Sarayu hostel ke mess me ek notice lagate hain: khane me kya hai, aur har dish ki kitni plates banani hain. Aaj se ye notice ek program likhega.

**Is program ka koi page nahi hai.** Ye Node me chalta hai, yaani browser ke bahar JavaScript. Isliye yahan `document` nahi hai, aur `alert` bhi nahi. Ye `console.log` se baat karta hai, aur har call ek line print karti hai. Program apni pehli line se aakhri line tak chalta hai, aur phir khatam ho jaata hai.

Log aisa program terminal me command type karke chalate hain. Terminal ek window hai jo type ki hui commands leti hai. Yahan ye kaam Run button kar deta hai:

```
node notice.js
```

Dishes `menu.js` me taiyaar hain. Har dish ka ek `name` hai aur uski `plates`. **`notice.js` poora karo** taaki wo bilkul ye print kare:

```
Dinner tonight
1. Rajma: 110
2. Jeera rice: 140
3. Kheer: 64
Plates in all: 314
```

- Pehli line hamesha `Dinner tonight` hai.
- Phir har dish ki ek line, menu ke order me, number 1 se shuru.
- Aakhri line me saari dishes ki plates ka total hai.

Menu roz badalta hai, to usme zyada dishes ho sakti hain ya sirf ek. Mess band ho to ek bhi dish nahi hoti. Tab notice me bas do lines hoti hain: `Dinner tonight` aur `Plates in all: 0`.
