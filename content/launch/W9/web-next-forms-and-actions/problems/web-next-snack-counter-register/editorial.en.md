## A form that calls a function

In plain HTML a form's `action` is an address. In React it can also be a function. The line `"use server"` at the top of `app/actions.ts` makes every function of that file a **server action**: the browser never gets its code, only a way to call it. When Farida presses Add, the browser sends the fields, and the function runs on the server, next to the register.

## Reading the fields

The function gets a `FormData`. `formData.get("packets")` looks for a field with that `name`. An `id` is for the label and is not sent. A field without a `name` is not in the data at all, and `get` then gives `null`. `Number(null)` is `0`, so the mistake looks like a harmless zero in the list.

## A number field gives text

`type="number"` decides what can be typed, not what arrives. The value is the text `"30"`. If it is kept like that, `36 + "30"` is `"3630"`, and the total is wrong from then on. TypeScript warns here, because `get` may give text, a file or `null`. Silencing the warning with `as` hides exactly this bug; `Number(…)` removes it.

[[code-tabs]]

## Good to know

`required` and `min` are a help for an honest person at the keyboard. They are not a guard, since a form can be sent without this page. The next problem is about that.
