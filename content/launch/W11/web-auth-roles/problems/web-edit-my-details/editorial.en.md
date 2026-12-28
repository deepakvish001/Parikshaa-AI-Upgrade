## The idea

A form on a page has two boxes, name and phone. The request behind it can hold anything. So a server must never ask "what did they send?" but "**what may this person set here?**". Writing the whole body into the record hands the pen to the sender. At work this hole is called mass assignment.

The second hole is a copy. A role written into the session at login is as old as the login.

## Step by step

**1. A list of what may come in.** For each route, name the allowed fields, and refuse the rest before anything is written:

```js
const holdsOnly = (fields, body = {}) =>
  Object.entries(body).every(([field, value]) => fields.includes(field) && isText(value));
```

A list of what is forbidden is always one field short. Today you remember `role`; `approved` is found by the attacker. Next year's new field is closed here from its first day.

**2. The server decides the rest.** At sign-up `role` and `approved` are written out by hand. In the old code `{ role: "resident", ...fields }` looked safe, but the later one wins, and the sender's `role` came later.

**3. A role has its own door.** Only `PUT /people/:id/role` changes it, `only("secretary")` stands before it, and the value must be in the list. A role of any word would be saved today and might mean something tomorrow.

**4. Ask again at every request.** The session keeps the person's id, and nothing that can change:

```js
const person = findPerson(sessions.get(req.cookies.sid));
```

Now the change works in every open login at the same moment, for a role given and for a role taken.

## Common mistakes

- **`{ ...person, ...req.body }`**, the shortest edit route there is.
- **Checking after writing.** The answer is `400`, and the name has changed all the same.
- **Dropping unknown fields without a word.** That is safe too, and many servers do it. Here we refuse, so that an honest sender learns of the mistake.

At work a schema does step 1, such as a strict object in `zod`. A real server also writes down who gave which role to whom, and asks for the password again before such a change. One question stays open here: what if the only secretary gives the role away?

## The whole solution

[[code-tabs]]
