## The idea

React keeps a component's state while it sees the same component in the same place. The desk draws one `VisitNote`, always in the same place, so for React it is one note, whoever the farmer is. A `key` changes that. When the key is a new one, React throws the old component away and starts a new one, with empty state.

## Step by step

**1. Remember which farmer, not the farmer.**

```jsx
const [openId, setOpenId] = useState(farmers[0].id);
const farmer = farmers.find((one) => one.id === openId);
```

New readings arrive as new objects. The id stays the same, so each render finds the newest object in the list.

**2. Say whose note it is.**

```jsx
<VisitNote key={farmer.id} farmer={farmer} />
```

Another farmer has another id, so the note starts again. New readings keep the id, so the typing stays. A key is not only for lists: it works on a single component too.

Going back is also a fresh start. The first note was thrown away, and React did not store it anywhere.

## Common mistakes

- **The name as the key.** Two farmers are called Ramesh Patil. Between them the key does not change, so the note goes along.
- **The reading inside the key.** Then each new reading is a new key, and half a sentence is lost.
- **A count of presses as the key.** Pressing the farmer who is already open empties the note.
- **The whole farmer in state.** That object is a copy from the moment of the press. The list gets new readings, the copy does not.

## The whole solution

[[code-tabs]]
