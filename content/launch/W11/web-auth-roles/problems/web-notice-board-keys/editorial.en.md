## The idea

Two different questions stand before a locked route. **Who are you?** and **may you do this?** The numbers of HTTP keep them apart, although their names do not help:

- `401` says: I do not know you. Log in and try again. The page can show its login form.
- `403` says: I know you, and the answer is no. Logging in again will not change it.

## Step by step

**1. A function that makes a middleware.** Each route needs other roles, but the work is the same. So `only` takes the roles and gives back a function that remembers them:

```js
export function only(...roles) {
  return (req, res, next) => { /* sees roles */ };
}
```

`only("secretary")` runs once, when the server starts. The inner function runs at every request. Each call has its own `roles`, so one route's list never touches another's.

**2. First who, then may.** Ask for the person before you read the role. The other way round, `req.person.role` breaks on `null`, or a stranger hears `403` and never learns that a login would help.

**3. Compare whole words.** `roles.includes(role)` on a **list** looks for one equal element. `includes` on a **text** looks for a piece, so `"secretary-helper".includes("secretary")` is true, and the helper has the secretary's keys.

**4. Stop.** `return` before each refusal. Without it the function goes on to `next()`: the answer says no, and the notice is gone all the same.

## What an attacker tries

They do not use your page. They send `DELETE /notices/1` themselves, so a hidden button protects nothing. They also add `"role": "secretary"` to the body. That is only a wish. The role comes from the server's own list.

## Common mistakes

- **Only the first role is compared.** It works until a route has two.
- **The roles kept in a variable outside `only`.** The last route then decides for all.
- **The check written again inside each route.** One day somebody forgets it.

At work people often write this small function themselves. Larger apps ask for a right, such as `notice:delete`, and keep one table that says which role has it. In a real server the people and their roles are in a database, and each refusal goes into the log.

## The whole solution

[[code-tabs]]
