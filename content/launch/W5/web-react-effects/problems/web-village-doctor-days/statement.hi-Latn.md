Tum gaon chunte ho, aur page wahan phone karke poochhta hai ki doctor kab baithte hain. Kuch gaon der se jawab dete hain, isliye page aksar galat gaon dikhata hai. **Component `DoctorDays` theek karo, file `doctor-days.tsx` me.** Baaki files fixed hain. Labels, id `status` aur class `day` waise hi rakho.

Sirf **sabse naya call** ginta hai. `#status` hamesha us gaon ki baat karta hai jo abhi chuna hai:

- kuch chunne se pehle: `Pick a village`
- jab tak sabse naye call ka jawab nahi aata: `Waiting for Sitapur…`, aur koi day nahi
- jawab aaya: `Sitapur, from call 2`, aur `days` ki har entry class `day` ke saath
- jawab aaya, par `days` khaali hai: `No doctor in Kheri this week, from call 2`
- line tooti: `The line to Sitapur broke`, aur koi day nahi

**Purane** call ka jawab ya tooti line kuch nahi badalti, chahe jab aaye. Rampur, phir Sitapur, phir dobara Rampur chuno, to wo naya call hai aur Rampur ka pehla call purana.

**Kaun jawab de, ye tum tay karte ho.** Panel **Phone line** me har khule call ke do buttons hain.

Type error ke saath Submit pass nahi hota.

**Example.** Rampur chuno, phir Sitapur. `Call 2: Sitapur answers` dabao: `Sitapur, from call 2`. Ab `Call 1: Rampur answers` dabao: page waisa hi rehta hai.
