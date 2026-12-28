A housing society lets each flat's owner sign up on its small server. Last month someone copied the file `owners.json`, and with it every owner's password. **Change `server.js` so that a password is never kept, never shown and never printed**, while login works as before.

`hash.js` is given. `await makeHash(password)` gives a text made from the password, called its **hash**; nobody can turn it back. `await sameAs(password, hash)` says `true` if this is the password it was made from.

| Request | Body | Answer |
|---|---|---|
| `POST /owners` | `flat`, `name`, `password` | `201` and the owner |
| `POST /login` | `flat`, `password` | `200` and the owner, or `401` |
| `GET /owners` | | `200` and the list of owners |

- In every answer an owner is exactly `{"flat": "B-204", "name": "Farida"}`: no password, no hash.
- `owners.json` holds, for each owner, `flat`, `name` and `hash`, and nothing more. The password is nowhere in it.
- The password is nowhere in the log (what `console.log` prints).
- Only the password logs in. The hash sent as a password gets `401`.

The errors for a missing field (`400`) and for a flat that has signed up (`409`) are written already: keep them. `store.js` saves whatever you give to `addOwner`. The server uses `express` and listens on `process.env.PORT`.
