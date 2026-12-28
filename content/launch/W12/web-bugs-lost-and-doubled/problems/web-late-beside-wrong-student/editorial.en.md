## What we saw

Two people complain about one page, so we take them one at a time. First Meera's Tuesday, with a tick for Yusuf added:

| line | before | after Asha is taken off |
|---|---|---|
| 1 | Asha | Yusuf |
| 2 | Yusuf, tick | Kabir, tick |
| 3 | Kabir, `late` | Neha, `late` |

The names moved up by one line. The note and the tick did not move at all. **They belong to the line, not to the student.**

Then Dinesh's complaint. We open the page and touch nothing: `Lists sent by the office: 251` after ten seconds. That is about 25 lists a second, and one answer takes 40 ms. So the next question goes out as soon as the last answer is in.

## What to ask next

For the first: **how does React know which row is which?** The note lives in the row's own state. When the list is drawn again, React puts the old rows and the new ones side by side by their `key`, and an old row keeps its state.

For the second: **what does the answer change, so that the page asks again?** An effect runs again when something in its list of dependencies is different from last time. So we ask of each thing in that list: is it different, or only made anew?

## Where it was

**In `roll-list.jsx`** the key was the place in the list:

```jsx
<StudentRow key={index} line={index + 1} student={student} onRemove={onRemove} />
```

Before, Kabir was number 2 (counted from 0). After, Neha is number 2. For React that is the same row with a new student in it, so `late` stays. The row that goes away is the last one. The repair is a key that belongs to the student:

```jsx
<StudentRow key={student.roll} line={index + 1} student={student} onRemove={onRemove} />
```

**In `app.jsx`** the effect depended on `wanted`, and `wanted` was written in the component:

```jsx
const wanted = { branch: BRANCH, batch };
```

Each draw makes a new object. It holds the same words, but React compares with `Object.is`, and two objects are never the same one. So the circle closes: the list arrives, the state changes, the page is drawn, `wanted` is new, the effect asks again. The repair makes the object where it is used and depends on the text alone:

```jsx
askRollCall({ branch: BRANCH, batch }).then((list) => {
```

```jsx
}, [batch]);
```

`"Morning"` is equal to `"Morning"`, and the circle is broken.

## Repairs that only look right

- **`key={Math.random()}`.** Nothing jumps any more, because nothing is left: every draw throws all rows away, with their notes.
- **`key={student.name}`.** Fine in the morning. In the evening there are two students called Riya Patil, and after someone is taken off, the page shows one of them twice.
- **Only the notes kept by roll number.** Meera's words are repaired, but the ticks still jump.
- **An empty list `[]` for the effect.** The meter stands at 1 for ever, and **Evening** waits for ever.
- **Sorting the list when it arrives, with `[batch, order]`.** Everything looks right on the page. Only the meter shows that each change of the order asks the office again.

## How to see it sooner

Type into one row, then take away the row above it. That takes five seconds and finds this fault in any list. A list that never changes hides it, and React gives no warning for an index as the key.

For effects, keep your hands still for ten seconds and watch the meter; in an app with a real server, watch the network panel. A quiet page asks nothing. And read the dependencies one by one: a text or a number is safe, but an object, an array or a function made in the component is new at each draw.

[[code-tabs]]
