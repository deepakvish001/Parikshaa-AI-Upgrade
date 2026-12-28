At Kavya and Rohan's wedding, a cousin writes every gift in a register. The newest gift stands on top. Beside each gift there is a tick for "thanked" and a field for a few words. Only the first gift shows so far.

**Write the component `GiftRegister` in `gift-register.jsx`.** The other files are fixed. It gets the prop `gifts`, an array that already has the right order. A gift looks like `{ id: 101, guest: "Sharma family", what: "Silver coin" }`.

- Show one `GiftRow` for each gift, in the order of the array, inside the `ol`. A `GiftRow` is an `li` already.
- The line with the id `count` tells how many there are: `Gifts written: 3`.
- The tick and the words **stay with their own gift**, when **Next gift** puts a new one on top and when **Turn the list** turns the order round. A new gift starts without a tick and without words.
- One guest may bring several gifts, even the same thing twice. Only the number `id` is never given twice.

**Example.** Type `Lovely colour` for gift 103 and press **Next gift**. Gift 104 is now on top with an empty field, and gift 103 below it still has `Lovely colour`.
