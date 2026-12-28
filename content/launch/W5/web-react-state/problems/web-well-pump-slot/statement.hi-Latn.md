Poora gaon ek pump se paani book karta hai, ek saajhe tablet par. Kishan pump khole to booking form aana chahiye. Abhi page toot jaata hai. **`pump-slot.jsx` ko theek karo.** Baaki files fixed hain. Labels, button **Field details** aur id `cost` waise hi rakho.

- Jab tak `isOpen` false hai, sirf text `The pump is closed` hai. Jab wo true hai, form hai.
- `#cost` batata hai ki chune hue ghante kitne ke hain: 2 ghante ke liye `To pay: ₹80`.
- **Field details** us hisse ko kholta aur band karta hai jisme **Crop** aur **Meter reading now** hain. Shuru me wo band hai. Band hone par uske fields page se hat jaate hain.
- **Your name**, **Hours of water** aur **Crop** me jo bhara wo rehta hai, hissa band hone par bhi aur pump band hone par bhi. Jo hissa khula tha wo pump khulne ke baad phir khula hai.
- **Meter reading now** alag hai. Meter chalta rehta hai, isliye purani reading bekaar hai. Field jab bhi wapas aata hai khaali hota hai, hissa band karne ke baad bhi aur pump band hone ke baad bhi. Doosre fields me likhne se wo khaali nahi hota.

**Example.** Pump kholo, Field details dabao, crop me `Wheat` aur reading me `482` likho. Field details do baar dabao: crop `Wheat` hai, reading khaali hai.
