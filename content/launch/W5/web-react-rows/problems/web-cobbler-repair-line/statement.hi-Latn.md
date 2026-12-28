Ramdin joote usi order me theek karta hai jisme wo aaye. Har card par wo ek note likhta hai, jaise `Use black thread`. Par jab pehla pair ho jaata hai aur line se nikalta hai, uske notes galat jooton ke neeche aa jaate hain. Karke dekho: Brown sandals ke liye note likho, phir **First pair done** dabao.

**`repair-line.jsx` me component `RepairLine` ko theek karo.** Baaki files fixed hain. `RepairLine` ko prop `pairs` milta hai, jo ek array hai. Har pair ki apni `id` hai. `PairCard` ek card aur uska note field banata hai.

- Har pair ka ek `li` dikhao, array ke hi order me, aur uske andar uska `PairCard`.
- Note apne hi pair ke saath rehta hai, jab pehla pair jaaye tab bhi, aur jab peeche naya pair aaye tab bhi.
- Jis card par note nahi hai uska field khaali rehta hai.
- `pairs` khaali ho to text `No pair is waiting` dikhao, aur koi list nahi.

Dono buttons taiyaar hain. Wo `pairs` ko tumhare liye badalte hain.

**Example.** Brown sandals ke liye `Use black thread` likho aur **First pair done** dabao. Ab Brown sandals pehle hain aur unke paas `Use black thread` abhi bhi hai. School shoes ka note khaali hai.
