**`index.html` ke chaaron fields badlo** taaki unhe bharne me phone madad kare. Labels, `id` aur `name` waise hi rehte hain.

1. **Your name**: `autocomplete="name"` se browser save kiya naam suggest karta hai.
2. **Mobile number**: `type="tel"` phone wala keypad kholta hai, aur `autocomplete="tel"` save kiya number suggest karta hai.
3. **Pickup code** (SMS se aata hai):
   - Ye theek `6` characters ka hai: `minlength` chhote code ko rokta hai, `maxlength` chhathe ke baad typing rok deta hai.
   - `inputmode="numeric"` digits wala keypad kholta hai.
   - `autocomplete="one-time-code"` se phone SMS wala code suggest karta hai.
   - Code `0` se shuru ho sakta hai. Desk ko wo bilkul waisa mile jaisa type hua, tab bhi jab student field me up arrow key dabaye.
4. **Note for the desk**: zyada se zyada `80` characters. Ye khaali reh sakta hai.

Pehle teen fields par `required` pehle se hai. `desk.js` tayyar hai aur dikhata hai ki form kya bhejta hai.

**Example.** `Irfan Shaikh`, `9845012345` aur code `004812`: desk screen par `004812` aur `Irfan Shaikh, 9845012345` dikhta hai.
