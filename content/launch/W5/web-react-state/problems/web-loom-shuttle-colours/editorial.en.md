## The idea

State belongs to one **copy** of a component. `Shuttle` is written once, but it stands on the page three times. If the state is inside `Shuttle`, React keeps three values, one for each copy. In the starter the state is in `Loom`. There is one `Loom`, so there is one thread for all.

## Step by step

**1. Move the state into the part it belongs to.** Which thread is on this shuttle is a question for the shuttle:

```jsx
function Shuttle({ name }) {
  const [thread, setThread] = useState("");
```

**2. Let `Loom` only make the list.** It has nothing to remember now:

```jsx
<Shuttle key={shuttle.id} name={shuttle.name} />
```

The props `thread` and `onPick` are gone. A new shuttle is a new copy, so it starts at `""` without any help.

**3. Take the thread off with a second click.** Compare the clicked colour with the thread:

```jsx
onClick={() => setThread(colour === thread ? "" : colour)}
```

`aria-pressed={colour === thread}` needs no state of its own. It follows from the thread, so at most one button is pressed.

## Common mistakes

- **A `let` outside the component.** All copies share it. The page looks right for a while, as only the clicked shuttle is drawn again. Add a shuttle, and all of them jump to the last colour.
- **State in each button.** Now a button does not know about its neighbours, and `Red` stays pressed after `Gold` is picked.
- **An object in `Loom`, kept by name.** Two shuttles called `Spare shuttle` share one thread. With the `id` it would work.
- **No second click.** `setThread(colour)` alone never takes a thread off.

## The whole solution

[[code-tabs]]
