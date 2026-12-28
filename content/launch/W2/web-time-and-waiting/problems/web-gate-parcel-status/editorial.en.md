## The idea

A question to a server has three faces: **waiting**, **answered**, **failed**. Each must be seen on the page. With `async` and `await` they become three places in one function: before `await`, after it, and in `catch`. What must happen at the end in every case goes into `finally`.

## Step by step

**1. One function for one question.** The form and Try again both need it, so it takes the room as its input:

```js
async function ask(roomNo) { … }
```

**2. Before the wait.** Write `Looking for room 214…`, disable the button, hide Try again. All this runs at once, because the function only pauses at `await`.

**3. The wait and the answer.**

```js
try {
  const parcel = await findParcel(roomNo);
  // null, or { from, shelf }
}
```

`null` is an **answer**, not a failure: the register opened and there is nothing in it. So test for it before you read `parcel.from`.

**4. The failure.** When the promise rejects, `await` throws, and the code jumps into `catch`. There you write the sorry line and show Try again.

**5. Always.**

```js
finally {
  find.disabled = false;
}
```

`finally` runs after a good answer and after a failure. One line in one place, and the button can never stay dead.

**6. Remember what was asked.** The field may change while someone reads the message. So `ask` keeps its room in `askedFor`, and Try again uses that.

## Common mistakes

- **Enabling the button only after the answer.** When the register does not open, the page is stuck and needs a reload.
- **Reading `parcel.from` when `parcel` is `null`.** That throws an error inside `try`, `catch` takes it, and the page blames the gate although it answered well.
- **Never hiding Try again.** It then stands beside "Looking for…", and one more press starts a second question.
- **Forgetting `await`.** Without `await`, `parcel` is the promise itself, and the page says `undefined`.

## The whole solution

[[code-tabs]]
