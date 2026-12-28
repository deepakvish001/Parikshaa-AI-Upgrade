Library ka reading room har reader ko ek number wala day card deta hai. Reader har counter par number dikhata hai aur naam dobara nahi batana padta. Jo card kuch der tak na dikhaya jaaye wo band ho jaata hai, aur koi card hamesha nahi chalta.

Website bhi yahi karti hai. Login ke baad server ek **session** banata hai aur browser ko uska **id** deta hai. Browser har request ke saath id bhejta hai. Poori site ke liye do limits tay hain, seconds mein:

- `idle`: session tab khatam hota hai jab uske **aakhri use** ko `idle` seconds ho jaayein. Login uska pehla use hai, aur har visit jise andar aane diya gaya, naya use hai.
- `total`: session tab khatam hota hai jab uske **login** ko `total` seconds ho jaayein, chahe use kitni hi baar use kiya ho.

Jis second par limit poori hoti hai, usi second par session khatam ho chuka hai. Khatam session kabhi wapas nahi aata.

**Class `CardDesk` likho** in methods ke saath:

- `constructor(idle, total)`
- `login(time, user, id, oldId)`: naye `id` ke saath `user` ka session shuru karta hai. Browser ke paas pehle se koi id thi to wo `oldId` mein hai, warna wahan `null` hai. `oldId` ka session, agar hai, ab khatam hota hai, maalik koi bhi ho. Usi user ke baaki sessions chalte rehte hain.
- `visit(time, id)`: is session ka user return karta hai. Is id ka koi session nahi chal raha to `"login again"` return karta hai.
- `logout(time, id)`: is id ka session khatam karta hai. Aisa session na ho to kuch nahi hota.

Events time ke kram mein aate hain. Ek hi second mein kai aa sakte hain; tab wo diye gaye kram mein hote hain.

Yahan naya id tumhe program deta hai, aur wo pehle ke kisi session ka id kabhi nahi tha. Asli server ko lambe aur random ids banane chahiye: jo id ka sahi andaza laga le, use hi maalik maan liya jaata hai.
