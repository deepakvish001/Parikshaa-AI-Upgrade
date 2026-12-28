Tumhe kamra badalna hai aur saamaan ke liye tempo chahiye. Tum left me gaadi ka button dabate ho, par fare card hamesha Three-wheeler dikhata hai. **`booking.jsx`, `vehicle-picker.jsx` aur `fare-card.jsx` badlo** taaki buttons aur card hamesha ek hi baat kahein. Baaki files fixed hain. Texts, classes, ids aur `aria-pressed` waise hi rakho.

- **Card buttons ke saath chalta hai.** Gaadi ka button dabao: `#card-name`, `#card-load` aur `#fare` ab usi gaadi ke hain. Ye har baar hota hai, sirf pehli baar nahi.
- Fare matlab gaadi ka `fixed` charge, plus har km ka `perKm`.
- **Buttons card ke saath chalte hain.** Card ka button **One size bigger** `vehicles` ki agli gaadi chunta hai. Card badalta hai, aur left me ab usi gaadi ka button daba hota hai. Har waqt theek ek button daba hota hai.
- Sabse badi gaadi par **One size bigger** `disabled` hota hai.
- Gaadi badalne par tumhara likha distance waisa hi rehta hai.

**Example.** Page Three-wheeler aur 10 km ke saath khulta hai: `₹270`. Mini truck dabao: card kehta hai `Mini truck`, `Carries up to 1000 kg` aur `₹480`. Distance 25 karo: `₹750`.
