## The idea

Whoever uses a hook puts its functions into effects, timers and lines like the one here. There a function has two jobs that seem to pull apart. It must **stay the same**, or the effect runs again. And it must **know the newest state**, or it works on an old queue. Both go together as soon as the function does not read the state itself, but only tells React how the next state is made.

## Step by step

**1. One state for the desk.** Taking a text out of the queue and playing it is one step, so both stand together:

```ts
const [desk, setDesk] = useState<Desk>({ playing: null, waiting: [] });
```

**2. Functions that need nothing from their draw.**

```ts
const add = useCallback((text: string) => {
  setDesk((now) => ({ ...now, waiting: [...now.waiting, text] }));
}, []);
```

`useCallback` with an empty list gives back the function of the first draw each time. That is safe here, as `now` comes from React and not from the draw. `setDesk` is always the same function too. Three calls in one click: each gets the desk that the call before it has made.

**3. An empty queue changes nothing.**

```ts
const [first, ...rest] = now.waiting;
return first === undefined ? now : { playing: first, waiting: rest };
```

Give back `now` itself, and the state stays as it is.

`useReducer` does the same job well: its `dispatch` never changes, and each function sends one action.

**4. No function gives a text back.** React may run the inner function later, so `playNext` could not yet know the text. What was played stands in `playing`.

## Common mistakes

- **Plain functions.** The queue is right, but each letter in the field draws the desk again, and the panel counts `Joined 2 times`, `Joined 3 times` and on.
- **`useCallback` with `[]` around `[...waiting, text]`.** It joins once, but it knows the first, empty queue for ever. Each new announcement throws the others out.
- **A ref that an effect fills.** It is right for one call in a click. Send three at once: all three read the same old queue, and only the last one is left.
- **`first ?? null` for an empty queue.** Press Play next once too often, and the loudspeaker shows `Nothing yet`.

## The whole solution

[[code-tabs]]
