## The number you read is already old

Two people ask for the last lamp. Both requests read 1, both find that enough, both take it. Nothing in either of them is wrong. The mistake is the gap between reading and taking: whatever you read before a wait is a picture of the past.

Reading once more just before the write makes the gap smaller, not zero. Let the one who owns the number do both in one step: "take one, if that leaves 0 or more". The shelf can do that, and so can every database, with a condition in the update. If your own code did it with a lock, it would hold only as long as there is one server.

## A cart is one thing

Two lines with 2 lamps each are both fine when you look at them alone. The rule is about their sum. And if the third line of a cart is short, the first two must not stay taken. You could take line by line and give back when one fails, but then somebody else is refused in between because of an order that never was. Hand over the whole cart in one step, and there is no half cart to clean up.

## One door out of "open"

A hold can end in four ways: paid, cancelled, refused by the bank, out of time. In the old code each way had its own look at the state. Cancel asked only whether the hold was paid, so a second one gave everything back again. And two of the ways forgot to give anything back.

Make one small function the only way out of "open". It looks and changes without a pause, and says whether it was you. Whoever gets a yes does the rest: gives back, once. Everybody else hears `not_open`.

## Close first, then call the bank

The bank is slow and cannot be called back. If the hold stays open while you wait, a second tap pays again, or the clock ends the hold and the lamp goes to somebody else while the money is on its way. So there is a state in between: `paying`. It says "somebody is at it, hands off".

What if the server dies in that state? Then nobody knows whether the money was taken. Real shops ask the bank afterwards, by the id of the hold. That is why it is sent along.
