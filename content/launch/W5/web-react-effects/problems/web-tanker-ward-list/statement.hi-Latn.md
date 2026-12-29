**`tanker-list.tsx` me component `TankerList` theek karo**, taaki wo tanker office ko tabhi call kare jab kuch naya poochhna ho. List sahi hai, par panel **Tanker office** me har jawab ke baad page phir call karta hai, bina ruke. Baaki files fixed hain. Labels, class `street` aur texts waise hi rakho.

- Page khulne par office ko **ek baar** call jaata hai.
- **Ward** ya **Big tankers only** ke har badlav par **ek** aur call jaata hai, tab bhi jab tum pehle wali choice par lauto. Phir list me jawab dikhta hai.
- **Find a street** sirf wo streets dikhata hai jinme likha hua text ho, chhote ya bade letters se fark nahi padta. Trips aa chuki hain, isliye kisi ko call nahi jaata.
- Jab dikhane ko kuch na bache, list kehti hai `No tanker for this choice`.

**Page ki ghadi ruki hai.** Uske buttons use aage badhate hain, aur office call ke 1 second baad jawab deta hai.

Type error ke saath Submit pass nahi hota.

**Example.** 1 second later dabao: Ward 4 ki chaar streets, aur `Calls to the office: 1`. Ward 7 chuno aur use phir dabao: uski teen streets, `Calls to the office: 2`. 10 seconds later ke baad bhi wo 2 hi hai.
