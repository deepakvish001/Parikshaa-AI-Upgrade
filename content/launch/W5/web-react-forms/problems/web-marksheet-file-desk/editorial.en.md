## The idea

A file field belongs to the browser. React can read what was chosen, but it cannot put a file there. The only value you may write is empty text, and that takes the file out. So there are two places that must agree: the field in the page, and what your state says about it. Every path that forgets the file has to empty both.

## Step by step

**1. One state for all that the desk says.**

```jsx
const empty = { file: null, problem: "", sent: "" };
```

Each action starts from `empty`, so no old message can stay behind.

**2. Read the file in `onChange`.** `event.target.files` is a list, also when only one file is allowed.

```jsx
const file = event.target.files[0];
const problem = file ? problemOf(file) : "";
```

A file knows its `name`, its `size` in bytes and its `type`.

**3. One function that empties both places.**

```jsx
function clear(message) {
  field.current.value = "";
  setDesk({ ...empty, ...message });
}
```

A wrong file, Remove and Send all use it. Only the message differs.

**4. Send.** `event.preventDefault()` keeps the page. After that `desk.file` decides: a file is sent, or the person is asked for one.

## Common mistakes

- **Remove clears the state alone.** The page says `No file chosen yet`, but the file is still in the field. The person chooses it again, and nothing happens: for the browser nothing has changed, so there is no `change` event.
- **The ending of the name.** `RESULT.PDF` is a good file, and `endsWith(".pdf")` refuses it. The `accept` attribute only helps in the file window. Look at the file in your code too, and a real server looks once more.
- **The old file stays after a wrong one.** The person reads an error and presses Send, and a file goes out that they wanted to replace.
- **Trusting `FormData` to be empty.** For an empty file field `get` gives a file with no name and size 0. It is an object, so `if (file)` is always true.

## The whole solution

[[code-tabs]]
