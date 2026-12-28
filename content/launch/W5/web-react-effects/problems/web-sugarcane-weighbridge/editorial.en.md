## The idea

The weight does not belong to React. The scale changes it, and React hears nothing of that. Each part that shows it needs three things: read the value, hear of each change, and stop listening at the end. `useSyncExternalStore` does all three.

## Step by step

**1. Say what a part wants to know.** Two small functions read the scale and give a number or a text:

```tsx
const kgNow = () => read().kg;
```

React calls such a function often and compares the answers with `Object.is`. An equal number means that nothing changed. The object from `read()` is a new one each time, so it would never be equal.

**2. Follow the scale.** Every part does it for itself, with the same source:

```tsx
const kg = useSyncExternalStore(subscribe, kgNow);
```

After it has subscribed, the hook looks once more. So the change between the first drawing and the listening is not lost, and the dust is gone.

**3. Read directly in the handler.** A press happens now, so `kgNow()` is right there. Drawing is different: what is drawn has to listen.

An effect can do it too: read again, subscribe, and return the function that ends it. Then the value is a copy in state, and you must remember each of the three steps yourself.

## Common mistakes

- **No second look.** `useState` took 40 kg, the scale went to 0, and only then did the effect subscribe. `40 kg` and `steady` stay there until the first trolley comes.
- **No end.** The display is put away, and the scale still says `Listeners: 4`. Bring it back, and there are 8.
- **One part only reads.** The slip desk calls `stateNow()` while it is drawn. That was when the dust still lay there, `steady`. Nothing draws it again, so its button works beside an orange `moving`.
- **The whole object as the snapshot.** React sees a change at every look, draws again and again, and stops with an error. The page stays empty.

## The whole solution

[[code-tabs]]
