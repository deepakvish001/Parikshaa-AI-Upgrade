## The idea

Every private page has the same first question: who is this? Written once, in a function that runs before the routes, it cannot be forgotten in one of them. Such a function is called a **middleware**. It does one of two things: it answers, or it calls `next()`. Never both.

## Step by step

**1. From the cookie to the person.** The cookie gives an id, `sessions` turns it into the person's id, and the records turn that into the person:

```js
const personId = sessions.get(sid);
const person = personId ? await findPerson(personId) : null;
```

**2. Nobody found: answer and stop.** The `return` matters more than the `401`. Without it the function runs on to `next()`, and the route does its work behind the refusal. The stranger reads "Please log in", and the door has opened.

**3. Somebody found: hand them on.** `req` belongs to this one request, so `req.person` cannot be mixed up with anybody else's. A variable outside the function is shared by all requests. It still holds the last visitor when the next one comes without a cookie.

**4. Ask the records every time.** The session holds only the person's id. If it held a copy of the person, a changed name would stay old, and somebody who moved out would keep the door for as long as their login lives. One more read for each request is the price, and it is a small one.

**5. Clean up.** The id of a removed person will never be good again. Take it out of `sessions`.

## Common mistakes

- **Remembering the person in a `Map`** "because the records are slow". It is the same old copy, in another place.
- **Another message for a removed person.** "Your account was deleted" tells whoever holds an old cookie more than they need.
- **Only hiding the button on the page.** Anybody can send `POST /my/door` without the page.

At work `passport` does this job in many Express apps, and puts the person into `req.user`. People also write `app.use("/my", needPerson)` once, so that a page added next year is closed from its first day. A real server also ends the sessions of a person at the moment they are removed.

## The whole solution

[[code-tabs]]
