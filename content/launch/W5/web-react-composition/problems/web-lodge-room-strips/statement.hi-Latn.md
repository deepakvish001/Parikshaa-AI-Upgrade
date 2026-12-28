Pine Lodge apne rooms, halls aur notes strips me dikhata hai, aur sab ek hi part banata hai, `Strip`. Strip me teen jagah hain: `start`, uske andar ka text, aur `end`. Page, yaani `lodge.jsx`, unhe picture, number, price ya button se bharta hai. Abhi sirf text draw hota hai. **`strip.jsx` me `Strip` likho.** Baaki files fixed hain.

- **Strip** class `strip` wala `li` hi rehti hai. Left se right usme `strip-start`, `strip-text` aur `strip-end` hain: har bhari jagah ke liye us class ka ek element.
- **Khaali jagah kuch nahi chhodti:** na element, na khaali box, na gap. Jagah tab khaali hai jab page use kuch na de, ya `null` ya `false` de.
- **Number `0` bhi kuch hai.** Jo hall floor `0` par hai, ya jisme `0` beds free hain, wo use baaki numbers ki tarah apne box me dikhata hai.
- **Jagah me rakhi cheez kaam karti rehti hai.** Book room 5 ke baad page wahan `Booked for you` rakhta hai.
- Show the prices band ho to price apne box ke saath hat jaati hai.

**Example.** Room 3 me bed ki picture, uska text aur `₹700` hai. Room 8 me picture aur text hai, aur aakhir me koi box nahi. Roof hall me shuru me `2` aur aakhir me `12` hai.
