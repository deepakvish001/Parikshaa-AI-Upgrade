## Who waits for whom

Four lines with `await`, one under another, look tidy. They also say something that is not true: that the bus can only be asked for when the weather is known. Draw it instead:

- `trekCalled` needs only the address.
- `leaderOf`, `weatherIn` and `busTo` need the trek, but nothing from each other.

So there are two steps, not four. The first has to be alone: nobody can ask for the weather of a village before the village is known. In the second, three questions leave together.

## Asking and waiting are two things

Calling `busTo(trek.village)` sends the question at once and gives back a promise. `await` only waits. `Promise.all` takes a list of promises that are **already on their way** and waits for them all:

```tsx
const [leader, weather, bus] = await Promise.all([
  leaderOf(trek.leaderId),
  weatherIn(trek.village).catch(() => "not known"),
  busTo(trek.village),
]);
```

With real data the jeep is a database or another service. If each takes 200 ms, the old page needs 800 ms and this one 400 ms. A visitor feels that.

## When one of them fails

`Promise.all` fails as soon as one of its promises fails. Often that is right: a page without its trek makes no sense. The weather is an extra, so its failure is turned into a value before the list sees it. `Promise.allSettled` works too, but then every result has to be unpacked.

## Checking early

`notFound()` stands between the two steps. An unknown address stops there, before three more questions are sent for nothing.

## Another way

Three small `async` components, side by side, each asking its own question, also leave together: React starts all the children before it waits for one. That is often nicer when each part of the page has its own look. But a component **inside** another starts only when the outer one is done, and then the trips are back.

## Common mistakes

- **`await` inside the list.** `Promise.all([await a(), await b()])` waits one after another, and `Promise.all` gets finished values.
- **Asking for the leader first**, because it feels more important. The order on the page has nothing to do with the order of asking.

[[code-tabs]]
