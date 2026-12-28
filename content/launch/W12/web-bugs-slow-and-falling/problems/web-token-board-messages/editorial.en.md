## What I saw first

I gave three tokens to three phones and pressed Ready on the third. Then I opened `/ops/messages`:

```
[ {to: "9000000003", text: "Token 3: …"},
  {to: "9000000003", text: "Token 3: …"},
  {to: "9000000003", text: "Token 3: …"} ]
```

Three tokens, three messages, all to the right phone and all for the right token. So nobody is mixed up. The same work is done three times. Kamala ji had token 9 and got nine: the number of messages is **the number of tokens given so far**.

Next I read `/ops` after every token I gave. `listeners` said 4, 5, 6, and it never came down, not even when a token was collected. After the tenth token Node wrote in the terminal: `MaxListenersExceededWarning: Possible EventEmitter memory leak detected. 11 ready listeners added`.

## Where it was

What adds a listener for each token? `POST /api/tokens` calls `tellWhenReady()`, and that does this:

```js
bus.on("ready", (token) => {
  …
  sendSms(token.phone, …);
});
```

It reads like "tell **this** token when it is ready". But `bus` is one and the same for the whole program, and `on` means "from now on, every time". The listener added for token 1 hears about token 9 as well, and sends its message to the phone that the event brings. Nine listeners, nine messages. A restart empties the bus, and so the morning is always good.

The second half of the report, the slow computer, has a cousin of this fault. `activity.js` pushes a line for every event and shows the last 20. Nothing ever takes a line away. In `/ops` the number `activity` only climbs.

## The repair

Listen once, when the program starts. The event already says which token is ready:

```js
bus.on("ready", (token) => {
  const plates = token.plates === 1 ? "1 plate" : `${token.plates} plates`;
  sendSms(token.phone, …);
});
```

`server.js` imports `messages.js` so that this line runs, and the route no longer calls anything. And the activity stays short:

```js
activity.push({ at: clock.format(new Date()), text });
if (activity.length > KEPT) activity.shift();
```

## Why the quick repairs are not enough

- **`once` in place of `on`.** "Once" means the first Ready of **anybody**. Token 3 is ready first, and the listeners of tokens 1 and 2 are used up with it. Their phones stay silent.
- **`removeAllListeners("ready")` before adding.** One message again! But the activity listens to the same event, and its listener is gone too.
- **Each listener minds its own number, and `setMaxListeners(0)`.** The messages are right, the warning is gone, and a listener for every token of the day still lies in memory. The warning was the best clue we had.
- **Cutting the list when it is sent.** `GET /api/activity` was short before. It is the list behind it that grows.

## How to see it sooner

"Good after a restart, worse every hour" means: something is added for each request and never taken away. Look for `.on(`, `setInterval` and `push` **inside** a function that runs for each request. And read Node's warning as a question: why is there an eleventh?

## The whole solution

[[code-tabs]]
