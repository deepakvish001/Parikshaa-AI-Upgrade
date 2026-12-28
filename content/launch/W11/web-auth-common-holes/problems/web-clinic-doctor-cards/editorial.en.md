## The idea

What a page **shows** and what the server **sends** are two things. Anybody can open the address itself and read the whole answer. So the server must decide field by field what goes out, and name what is **allowed**. OWASP lists this hole among the top API risks, as part of *broken object property level authorization*; its older name is *excessive data exposure*.

## Step by step

**1. Build the card, do not cut the record.**

```js
const cardOf = ({ id, name, speciality, languages, room }) => ({
  id, name, speciality, languages,
  room: { number: room.number, floor: room.floor },
});
```

If you take away `salary` and `deskKey`, the code is right today. Next month somebody adds `bankAccount` to the store, and it is public the same minute, though nobody touched this file. With a list of allowed fields a new field stays inside until somebody names it. The room is an object of its own and needs its own list, or the `doorCode` goes along.

**2. Use it wherever a doctor goes out.** The booking's answer holds one too. The profile is the card with two fields more, so there is one place to change.

**3. Two kinds of error.** "This slot is taken" is written for the caller. "No answer from 10.0.0.7:27017 (user clinic_app)" is written for us: it names a machine, a program and a user. The status tells them apart:

```js
if (err.status >= 400 && err.status < 500) return res.status(err.status).json({ error: err.message });
const ref = randomUUID();
console.error(`fault ${ref}`, err);
res.status(500).json({ error: "Something went wrong", ref });
```

The broken JSON of a caller has the status 400 from `express.json()`, so it lands in the right case by itself.

**4. The ref joins both sides.** A patient reads it out on the phone, and we find the line in the log. Hiding an error without logging it would only make us blind.

**5. `app.disable("x-powered-by")`.** It closes no hole. It only stops telling everybody which holes to try first.

## Common mistakes

- **`delete doctor.salary`.** It forgets new fields, and it deletes the field in the store as well when the record is the store's own object.
- **Sending `err.message` "only without the stack".** The message is the part with the address in it.
- **One answer for all errors.** Then a patient does not learn that the slot is taken.

At work a `zod` schema can do the picking: an object schema drops every field that it does not name.

## The whole solution

[[code-tabs]]
