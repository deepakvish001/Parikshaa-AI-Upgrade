Noor sweets takes Diwali orders on this page and sends each one as an SMS. The page nearly works. But after an order, a new box or a changed number sends the customer another message, and the second order sends nothing. **In `sweet-order.jsx`, repair the component `SweetOrder`.** The other files are fixed. Keep the labels, the names of the buttons and the id `total`.

- **One press of Order sends one message**, with the order as it is at that moment. Two presses send two messages, also when the order is the same.
- Nothing else sends a message: not the start of the page, not another sweet, not **One more box** or **One box less**, not a key in **Mobile**.
- In `sms.js`, `sendSms(mobile, text)` sends one message to the number in Mobile. The text is `Order: 2 boxes of Besan laddu, ₹480`, or with one box `Order: 1 box of Besan laddu, ₹240`.
- `#total` always shows the boxes and the price: `1 box, ₹240`, `2 boxes, ₹480`.

The phone **Messages sent** shows every message that went out, oldest first.

**Example.** Press **One more box**, then **Order**: the phone has one message, `Order: 2 boxes of Besan laddu, ₹480`. Press **One more box** again: `#total` says `3 boxes, ₹720`, and the phone still has one message.
