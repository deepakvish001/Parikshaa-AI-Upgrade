**Write the class `CardDesk`, which keeps login sessions that end after too long without use, or too long after login.** After a login the server makes a **session** and gives the browser its **id**. The browser sends the id with every request. Two limits are fixed for the whole site, in seconds:

- `idle`: the session ends when `idle` seconds have passed since its **last use**. The login is its first use, and every visit that is let in is a new use.
- `total`: the session ends when `total` seconds have passed since its **login**, however often it is used.

At the very second at which a limit is reached, the session has already ended. An ended session never comes back.

**Write the class `CardDesk`** with these methods:

- `constructor(idle, total)`
- `login(time, user, id, oldId)`: starts a session of `user` with the new `id`. If the browser still had an id, `oldId` holds it, otherwise it is `null`. The session of `oldId`, if there is one, ends now, whoever owns it. Other sessions of the same user go on.
- `visit(time, id)`: returns the user of this session. If no session with this id is going on, returns `"login again"`.
- `logout(time, id)`: ends the session with this id. If there is none, nothing happens.

The events come in order of time. Several may come in the same second; then they happen in the given order.

Here the program hands you each new id, and it was never the id of an earlier session. A real server must make ids long and random: whoever guesses an id is taken for its owner.
