## What I saw first

I joined through the page, as any volunteer would, and I came in as a plain `volunteer`. So the form is right. The ledger is right too: it answers a volunteer with `403`.

But the second report was already in the Network tab. The answer to my joining was not five fields, it was seven: `salt` and `hash` came along.

## What I asked next

The form has no field for a role. Does the **server** know that? I sent what the form sends, with one line more:

```js
{ "name": "Test", "phone": "9800000199", "days": "Monday", "password": "long-enough", "role": "storekeeper" }
```

I got `"role": "storekeeper"` back. So Kunal needed no trick with passwords. He wrote one more word in the request, and the kitchen believed him.

## Where it was

The way of that word through the code:

1. `routes/volunteers.js` checks the name, the phone and the password, and then passes on **all of `req.body`**: `addVolunteer(details)`.
2. `addVolunteer` puts it together as `{ id, role: "volunteer", ...details, salt, hash }`. Whatever comes later in an object wins, so the visitor's `role` covers ours.

That spread has a good reason to be there. At the start the same function reads `data/volunteers.json`, where Sulochana's role must count. The function is honest. What is wrong is feeding it a stranger's object.

Then I looked for `req.body` in the other files, and found it in `PATCH /api/me`: `{ ...req.me, ...req.body }`. The same gift, open to everyone who has joined already.

And the rows of letters? Each route answers with `res.json(volunteer)`, the whole record. That was fine until the record got a password's hash. With the hash and the salt, anyone can try passwords at home, millions of them, and our server never notices.

## The repair

**On the way in**, take what you expect, by name, in both routes:

```js
const { name, phone, days, password } = req.body ?? {};
const details = { name, phone, days, password };
```

**On the way out**, send what you mean to send, by name, from every route:

```js
export const shown = ({ id, name, phone, days, role }) => ({ id, name, phone, days, role });
```

It makes a **new** object. The record in the register stays whole.

## Why the quick repairs are not enough

- **Only the joining.** Kunal joins as a volunteer and promotes himself a minute later with `PATCH /api/me`.
- **Only the list.** Joining, signing in, `/api/me` and the change of a role still send the hash.
- **`delete volunteer.hash` before answering.** That is the record itself, not a copy. The hash is gone from the register, and that person can never sign in again.
- **Taking out `role` alone.** The next one sends `id` or `hash`. A list of what is allowed is short and stays right; a list of what is forbidden never ends.
- **`400` for unknown fields.** A fair choice in another app, but here the rules say they are ignored.

## How to see it sooner

Search the code for `...req.body` and `Object.assign(…, req.body)`: each one lets a stranger name the fields. And search for `res.json(` with a whole record in it. Then open the Network tab once and read an answer to the end, not only the part that the page shows.

## The whole solution

[[code-tabs]]
