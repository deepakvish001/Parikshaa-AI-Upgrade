Blood donation camp me har donor ghar jaane se pehle kuch khaata hai. Farida likhti hai ki snack counter se kya-kya gaya. Page uska register aur total pehle se dikhata hai. Abhi usme kuch jodne ka tareeka nahi hai.

**`app/page.tsx` me**, total ke neeche ek form lagao jisme ye hon:

- ek text field, label **Item**,
- ek number field, label **Packets**,
- ek button **Add**.

Dono field `required` hain, isliye browser khaali form nahi bhejta.

**`app/actions.ts` me** `addToRegister` poora karo. Form bhejne par ye server par chalta hai. Ye dono field padhta hai aur `lib/register.ts` ke `addEntry(item, packets)` se unhe rakhta hai. Iski aakhri line, jo page ko dobara banwati hai, taiyaar hai.

**Example.** Register `Glucose biscuits: 24` aur `Mango juice: 12` se shuru hota hai, aur page par `Packets given: 36` likha hai. Farida `Bananas` aur `30` likhkar **Add** dabati hai. List me teesri line aati hai, `Bananas: 30`, aur total `Packets given: 66` ho jaata hai. Browser page ko dobara load nahi karta, aur baad me page kholne par bhi entry wahin hoti hai.
