Dam ke ek gate par ek waqt me ek hi keeper kaam kar sakta hai. Shaam ko do keepers ek hi order padhte hain, aur dono pahiya ghuma dete hain. **`gates.js` me `workAtGate(gate, keeper, work)` theek karo** taaki aisa ho hi na sake.

**Gate khaali hai:** call hote hi gate us keeper ka hai. Phir

1. `await write("Asha takes east")` logbook me line likhta hai (`logbook.js` me diya hai, 20 ms leta hai);
2. `work()` call hota hai. Wo async hai, aur `workAtGate` uska jawab wapas deta hai;
3. gate phir khaali ho jaata hai.

**Gate kisi ke paas hai:** `workAtGate` turant ek `Error` se fail hota hai jiska message `east is with Asha` hai. Ye keeper intezaar nahi karta, logbook me kuch nahi likhta aur koi kaam nahi karta. Gate usi ke paas rehta hai jiske paas tha, chahe kitne bhi logon ko mana kiya jaaye.

**Kuch galat ho jaaye:** `work()` ya logbook fail ho, to caller ko wahi error milta hai, aur gate phir khaali ho jaata hai. Logbook fail ho to `work` call nahi hota.

Alag gates ka ek doosre se koi lena-dena nahi: do keepers `east` aur `west` par ek saath kaam kar sakte hain.

Orders ki file me ek line ke orders ek hi pal me aate hain. Agli line tab shuru hoti hai jab wo sab khatam ho jaayein. `node main.js orders.txt` ye print karta hai:

```
Bhim: east is with Asha
logbook: Asha takes east
Asha begins at east
Asha: east is oiled
logbook: Bhim takes east
Bhim begins at east
Bhim: east is oiled
the day is over
```
