Nilgiri Hostel ke students gate par parcel lete hain aur apne phone par ek chhota form bharte hain. Delivery company har student ko SMS se 6 digits ka pickup code bhejti hai. Type karne me time lagta hai, aur desk par code galat pahunchta hai.

**`index.html` ke chaaron fields badlo** taaki phone madad kare. Unke labels, `id` aur `name` waise hi rehte hain.

1. **Your name**: browser student ka save kiya hua naam suggest kar sakta hai: `autocomplete="name"`.
2. **Mobile number**: `type="tel"` phone wala keypad kholta hai, aur `autocomplete="tel"` save kiya hua number suggest karta hai.
3. **Pickup code**:
   - Ye poore `6` characters ka hai: `minlength` chhote code ko rokta hai, `maxlength` chhathe ke baad typing rok deta hai.
   - `inputmode="numeric"` digits wala keypad kholta hai.
   - `autocomplete="one-time-code"` se phone SMS wala code suggest kar sakta hai.
   - Code `0` se shuru ho sakta hai. Desk ko wo bilkul waisa hi milna chahiye jaisa type hua, tab bhi jab student field me up arrow key dabaye.
4. **Note for the desk**: zyada se zyada `80` characters. Ye khaali reh sakta hai.

Pehle teen fields par `required` pehle se hai. `desk.js` taiyaar hai: form jo bhejta hai, wo use desk screen par dikhata hai.

**Example.** `Irfan Shaikh`, `9845012345` aur code `004812`: desk screen par `004812` aur `Irfan Shaikh, 9845012345` dikhta hai.
