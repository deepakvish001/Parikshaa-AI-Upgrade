Dam ke ek gate par ek waqt me ek hi keeper hota hai, phir bhi aaj raat do ne ek hi order padha aur dono ne pahiya ghuma diya. **`gates.js` me `workAtGate(gate, keeper, work)` theek karo** taaki aisa ho hi na sake.

**Gate khaali hai:** call hote hi gate us keeper ka hai. Phir

1. `await write("Asha takes east")` logbook me likhta hai (`logbook.js`, 20 ms);
2. `work()`, ek async function, call hota hai, aur uska jawab wapas milta hai;
3. gate phir khaali ho jaata hai.

**Gate kisi ke paas hai:** `workAtGate` turant ek `Error` se fail hota hai jiska message `east is with Asha` hai. Ye keeper na ruke, na likhe, na kaam kare. Gate usi ke paas rehta hai jiske paas tha, chahe kitnon ko mana kiya jaaye.

**Kuch galat ho jaaye:** `work()` ya logbook fail ho, to caller ko wahi error milta hai, aur gate phir khaali ho jaata hai. Logbook fail ho to `work` call nahi hota.

Alag gates ek doosre ka intezaar nahi karte: `east` aur `west` par ek saath kaam ho sakta hai.

File me ek line ke orders ek hi pal me aate hain; agli line un sabka intezaar karti hai. `node main.js orders.txt` ye print karta hai:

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
