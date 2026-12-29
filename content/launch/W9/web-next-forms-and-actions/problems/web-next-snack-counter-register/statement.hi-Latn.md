**Snack counter ke register page par form jodo** aur uska server action poora karo. Page blood donation camp me diye packets aur total dikhata hai.

**`app/page.tsx` me**, total ke neeche ek form lagao jisme ye hon:

- ek text field, label **Item**,
- ek number field, label **Packets**,
- ek button **Add**.

Dono field `required` hain, isliye browser khaali form nahi bhejta.

**`app/actions.ts` me** `addToRegister` poora karo. Form bhejne par ye server par chalta hai. Ye dono field padhta hai aur `lib/register.ts` ke `addEntry(item, packets)` se unhe rakhta hai. Iski aakhri line, jo page ko dobara banwati hai, taiyaar hai.

**Example.** Register `Glucose biscuits: 24` aur `Mango juice: 12` se shuru hota hai, aur page par `Packets given: 36` likha hai. Farida `Bananas` aur `30` likhkar **Add** dabati hai. List me teesri line aati hai, `Bananas: 30`, aur total `Packets given: 66` ho jaata hai. Browser page ko dobara load nahi karta, aur baad me page kholne par bhi entry wahin hoti hai.
