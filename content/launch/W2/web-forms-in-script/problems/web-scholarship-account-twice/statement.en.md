**Write `script.js`** so that `#bank-form` can be sent only when both account numbers agree. The browser's own checks (`required`, `pattern`) stay on. Your part is `#account` against `#again`.

**With every change in either field:**

| The two fields | `#state` says | `#again` for the browser |
|---|---|---|
| One or both empty | `Write the number in both fields` | no message of yours |
| Different | `The two account numbers are not the same` | **not valid**, with this text as its message |
| The same | `Both numbers are the same` | no message of yours |

While your message is set, the browser itself refuses to send. An empty `#again` is refused by `required` alone.

**The same** means the same digits, one by one: `0012345678901` is not `12345678901`. Numbers can be 18 digits long, and the last digit counts too.

**When the form is sent,** the page does not reload, and `#saved` says `Account ending 4321 saved`, with the last four digits. The next change in one of the two fields empties it.

**Example.** `#account` has a wrong digit and `#again` is right. The person corrects `#account`, and the form can be sent. (The scholarship is ₹12,000.)
