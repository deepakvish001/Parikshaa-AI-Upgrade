## The idea

After the login, the session id does the work of the password: whoever sends it is that person, and nobody asks again. But a cookie lies in the visitor's own browser, and they can write into it whatever they like. So the id must be something that cannot be guessed, and the server must believe only ids that it gave out itself.

## Step by step

**1. A long random id.** Ask the computer's secure random source:

```js
const id = randomBytes(32).toString("base64url");
```

That is 32 bytes, written as 43 characters that are safe in a cookie. There are so many such ids that a thief who tries a million every second will not hit one in a lifetime. 16 bytes would do too.

**2. The server remembers.** The `Map` leads from the id to the flat. The cookie is like a cloakroom token: it names a hook, and says nothing about the coat. An id that is not in the `Map` gives `undefined`, and `server.js` answers `401`.

**3. A new id at each login.** Phone and laptop get one each. Later, one of them can be ended without the other.

## What a thief tries

- **The next number.** Zeros in front make `2` longer, not harder to guess.
- **The hash of the next number.** `sha256("2")` looks random, but anybody can work it out. A fixed word in front does not help for long: whoever has seen the code knows it, and after a restart the count begins again and gives the same ids. What goes in must be unknown.
- **Their own text.** Base64 is only another way of writing. If the cookie holds `{"flat":"A-201"}` in base64, the thief reads it, writes `A-202` and is the neighbour.
- **The next `Math.random`.** It is not made for secrets. From a few of its numbers the next ones can be worked out.

## At work

People use a package such as `express-session`, which makes the id in this way and can keep the sessions in a database. Ours are in the memory, so a restart logs everybody out. A real server also ends old sessions, sends the cookie only over HTTPS, and never prints an id in the log.

## The whole solution

[[code-tabs]]
