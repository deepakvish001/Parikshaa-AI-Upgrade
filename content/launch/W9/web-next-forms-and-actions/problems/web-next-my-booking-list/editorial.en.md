## An id that travels

`cancelBooking.bind(null, booking.id)` makes a new function that already has its first argument. Each row gets its own. The id goes to the browser with the form and comes back with the click. On that way it is in somebody else's hands. `bind` is a tidy way to send a value, not a lock. The same is true of a hidden field.

## An action is an address

Every server action can be called from outside with a plain `POST`, without your page. "The button is only on their own rows" describes the page, not the action. So each action asks the three questions again:

1. **Who is asking?** From the session, never from the form.
2. **Is it theirs?** Look the booking up by its id and compare its owner.
3. **May it be done now?** A booking that is over stays.

`/old-link` calls the action with any number, as a stranger could. Without the second question, everyone who has entered can cancel for everyone. It is the most common hole in web applications, because nothing looks wrong as long as people only use the buttons.

[[code-tabs]]

## What to say to a stranger

Here nothing happens, silently. If you send a message, let it be the same for "not yours" and "does not exist". Otherwise the numbers of other people's bookings can be found by trying.
