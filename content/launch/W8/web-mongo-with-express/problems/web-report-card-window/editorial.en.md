## The idea

`express.json()` gives you whatever the caller has sent. You expect a text, but JSON can also hold an object. So this body arrives without a problem:

```json
{"roll": 14, "code": {"$ne": null}}
```

Put into a filter, it is no longer a value to compare with. It is an **instruction**: "the code is anything but null". Every card with a code fits. This attack is called operator injection.

[[code-tabs]]

The cure is short: before a value from outside goes into a filter, look at its type. Text and numbers cannot carry an operator, so nothing else is needed. A value that is missing is caught by the same line. That matters, because the driver sends `undefined` as `null`, and `null` in a filter also fits a document that does not have the field.

## One place for the unexpected

In Express 5 an `async` route that fails goes to the error handler by itself. This is a function with **four** arguments, after all the routes. It does two things: the whole error goes to the log, for you; one fixed sentence goes to the caller. The words of a database name fields, values and versions, and help only an attacker.

## Common mistakes

- **Checking only `code`.** `{"roll": {"$gt": 0}, "code": "mango-tree"}` then opens a card for someone who does not know whose code it is.
- **`String(code)`.** It does stop the attack, but the caller hears "wrong code" when the request itself was broken. And `Number("14")` lets text through that should be refused.
- **`err.message` in the answer.** Handy while you build, and a leak on the day it goes live.
- **"No such roll number" for one case and "wrong code" for the other.** That tells a stranger which roll numbers are real.
