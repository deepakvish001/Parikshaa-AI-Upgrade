The money order form at the hill post office has two parts that not everybody needs: a message, and a secret word for the postman. Today both are always open. **Change `OrderForm` in `order-form.jsx` so that each part is there only when the person wants it.** The file `post-counter.jsx` is given; you need not read it.

Your component gets two props that are true or false. The button and the tick box already change them. Keep all labels, names and classes.

**The message** (`Your message` and `Signed by`) is seen only while `messageOpen` is true. The button **Message** folds it away and opens it again.

- After folding and opening, both fields still hold what was typed.
- While it is folded, the Tab key goes past its fields.
- A folded message still goes to the counter with **Hand over**.

**The secret** (`Secret word` and the line below it) is there only while `secretWanted` is true.

- Without the tick, the field is not on the page at all, not even out of sight, and **Hand over** does not send the word.
- After a new tick, the field is empty.

**Example.** Type `Happy birthday` as the message, fold it and open it: `Happy birthday` is still there. Type `mango` as the secret word, take the tick away and tick again: the field is empty.
