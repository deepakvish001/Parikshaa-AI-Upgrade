## What the cookie holds

The cookie holds only the id of a session, a value nobody can guess. Who it belongs to stands in the store, on the server. If the cookie held the email, anyone could write `meera@nadipur.example` into it and be Meera.

`httpOnly` keeps the cookie away from scripts, so a script that slips into the page cannot copy it. `sameSite: "lax"` keeps the browser from sending it with a form on another site.

## redirect is a throw

`redirect` works by throwing a special error that Next.js catches. Inside a `try` your own `catch` gets it first. The session is open, the cookie is set, and still the reporter reads "Something went wrong". After a reload the desk opens, which makes the report hard to believe. So call `redirect` after the `try`.

## One message

If an unknown email gets its own message, a stranger can try a list of addresses and learn who works here. `checkPassword` helps: it gives `null` in both cases and takes the same time for both.

## Signing out is work for the server

Deleting the cookie only makes this one browser forget. A copy of the id, from a shared computer or a log, would still open the desk. `endSession` makes the id worthless everywhere.

`useActionState` brings the message to the form: what the action returns becomes the state. The form also works before the scripts have loaded.

[[code-tabs]]

## In real projects

Set `secure: true` as well, and give the session an end date. Many teams use a ready library such as Auth.js or Better Auth, and it does these same steps.
