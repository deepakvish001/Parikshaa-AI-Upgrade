Dairy ke counter par doodh ke do can hain. Buttons kaam karte hain: har button batata hai ki kya hua, par abhi koi jawab nahi deta. **`next-can.ts` me `nextCan(can, action)` likho.** Page ise abhi wala can aur ek action deta hai, aur jo can ye return kare wahi dikhata hai. Types `can.ts` me hain.

- **`{ type: "poured", litres: 5 }`**: litres can me jaate hain, par `holds` se upar kabhi nahi. `last` ban jaata hai `Poured 5 L`. Sab na aaye to can poora bharta hai aur bacha hua bataya jaata hai: `Poured 8 L, 4 L did not fit`.
- **`{ type: "sold", litres: 2 }`**: litres can se nikalte hain, par `0` se neeche kabhi nahi. `last` ban jaata hai `Sold 2 L`. Kam ho to jitna bacha hai sab bik jaata hai: `Sold 6 L, 2 L short`. `soldToday` utna hi badhta hai jitne litres sach me diye gaye.
- **`{ type: "emptied" }`**: `litres` `0` hai aur `last` `Emptied` hai.

Khaali ya bhara can bhi aise hi bolta hai: `Sold 0 L, 2 L short`, `Poured 0 L, 5 L did not fit`. Action jiski baat nahi karta, wo sab pehle jaisa rehta hai.

**Example.** Cow milk wale can me 40 L me se 20 L hai. Pour 5 L: `25 L of 40 L`. Sell 2 L: `23 L of 40 L`, aur `Sold today: 2 L`.
