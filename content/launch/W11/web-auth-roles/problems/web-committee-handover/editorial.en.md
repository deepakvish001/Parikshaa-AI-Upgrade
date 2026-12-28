## The idea

"At least one admin" is not a rule of one route. It is a rule about the **whole list**, and three routes can break it. And a rule that you look up first and act on later can be broken in between: both requests count two admins, both are content, and both take one away.

So two things are needed. One place that knows the rule, and nobody else at work between the question and the change.

## Step by step

**1. One function for every change.** It makes the change on a copy of the list and looks at the result:

```js
Object.assign(person, fields);
if (!people.some(isAdmin)) return refuse(res, 409, "The society needs at least one admin");
```

This asks "would it be right afterwards?" It needs no cases for demoting, removing or leaving, nor for one's own id. `isAdmin` looks at role **and** state, since a person who has left keeps their role in the list.

**2. One request at a time.** `last` is the promise of the request before. The next one starts when it is done, and becomes `last` itself. All three routes share it: with a queue for each, one admin could leave while the other steps down. The `catch` matters too, or one failed request would block all that follow.

**3. Who is asking? Ask in your turn.** If `whoIs` runs before the wait, its answer is old when the turn comes. An admin demoted meanwhile would still demote others. A right is checked at the moment it is used.

## What an attacker tries

A thief with a stolen admin login sends many requests at once: remove every other admin, before anybody takes the role away. The queue gives them no gap. After the demotion the next request already gets `403`.

## Common mistakes

- **Counting inside one route only.** The last admin then leaves by `DELETE /me`.
- **Counting again after the change and putting it back.** For a moment there was no admin, and two requests may both put theirs back.

This queue holds for one server process. With several, the database must keep the order: a transaction that locks the committee's row before it counts. A real server also asks for the password again before such a step, and writes down who did it.

## The whole solution

[[code-tabs]]
