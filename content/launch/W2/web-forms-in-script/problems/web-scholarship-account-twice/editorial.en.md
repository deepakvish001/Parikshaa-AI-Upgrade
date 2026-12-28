## The idea

The browser already knows how to stop a form, point to a field and show a message. It only does not know **your** rule. `setCustomValidity(text)` tells it: any text means "this field is wrong", and the empty text means "no complaint from me".

## Step by step

**1. Work out the message.** Either there is one, or it is `""`:

```js
const filled = account.value !== "" && again.value !== "";
const message = filled && account.value !== again.value ? "The two account numbers are not the same" : "";
```

An empty field is not a different number. There `required` does the work.

**2. Tell the browser every time.**

```js
again.setCustomValidity(message);
```

There is no `if` around it. The same line sets the error and takes it back.

**3. Listen to both fields.** A person may correct either one, so `compare` runs on the `input` of both. A pasted number also gives `input`.

**4. Send.** `submit` comes only when every field is valid. So the listener needs no check of its own. `slice(-4)` takes the last four digits.

## Common mistakes

- **Only the second field is watched.** The first number is corrected, both agree, and the page still says they do not.
- **The message is never emptied.** While the second number is being typed, it differs from the first. That old error stays, so even a right form is stuck.
- **`Number(...)` on both sides.** `0012345678901` and `12345678901` become equal. So do `123456789012345678` and `123456789012345679`, because a JavaScript number is not exact at that size. An account number is a text made of digits.
- **Setting it on `submit`.** That is too late: the browser has already checked. Worse, the next correct try is blocked by the old message, and `submit` never comes to clear it.

## The whole solution

[[code-tabs]]
