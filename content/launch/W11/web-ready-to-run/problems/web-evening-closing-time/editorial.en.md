## The idea

A shop closes in a fixed order: lock the door, serve who is inside, put the book away, switch off the light. A server does the same. If you change the order, somebody loses something. And there is a clock on the wall, because the one who sent `SIGTERM` does not wait for ever. After some seconds comes `SIGKILL`, and no program can hear that one.

## Step by step

**1. The door.** `server.close(callback)` stops listening at once. The callback comes when the **last line** is gone, so a promise around it is "everyone is served":

```js
const everyoneServed = new Promise((resolve) => server.close(resolve));
```

**2. The lines that stay open.** `server.close` also drops the lines that are idle at that moment. But a line that was busy then goes idle later, and Node holds it open for some seconds more, in case the browser asks again. So count the requests under way. When the count reaches 0 while we are closing, call `server.closeAllConnections()`. Nobody is cut off, since nobody is being served.

**3. The database after the callers.** The label writes in the book in its last step. Close the book before that, and the label is lost.

**4. The limit goes over everything.** Start the timer first, and never clear it. A paper jam, a caller who has fallen asleep, a database that does not answer: each of them ends with exit code 1. That code tells whoever looks at it that something was cut off.

**5. The second signal.** A flag sends it away.

## Common mistakes

- **`process.once`.** After the first signal nobody listens any more. The second one then does what it does by default: it ends the program on the spot.
- **`Promise.all` for the server and the database.** That looks quick, but the order was the point.
- **`process.exit(0)` in the first line.** This is the half label of the story.

Work that goes on after its answer was sent (a `202`) is not in the count. Keep its promises in a set and wait for them too. And `/ready` should say no as soon as closing begins.

## The whole solution

[[code-tabs]]
