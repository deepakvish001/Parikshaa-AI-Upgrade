## The idea

React draws what stands inside its root. The tab of the browser is not in there: it belongs to the browser, and nobody changes it unless our code does. For such things outside React there is the effect. It is a piece of code that runs after React has drawn, and brings the outside thing in step with what the page now shows.

## Step by step

**1. Work out the number.** The starter does this already. `unread` follows from the messages and from what was read, so it needs no state of its own.

**2. Write the title in an effect.**

```jsx
useEffect(() => {
  document.title = unread === 0 ? "Ward office" : `(${unread}) Ward office`;
}, [unread]);
```

**3. Say what it depends on.** The list at the end holds every value that the effect reads and that can change. After the first draw the effect always runs. Later it runs only when something in the list is different from last time. Here that is one value, `unread`.

The effect does not ask why the number changed. A click, a button, a message from the parent: all of them end in a new `unread`. That is why one effect is better here than a line in each handler.

## Common mistakes

- **An empty list `[]`.** The effect runs once. The tab says `(3) Ward office` for ever.
- **`[readIds]` as the list.** Opening a message works, but a new message changes `messages`, not `readIds`. The tab stays at the old number.
- **Setting the title in the click handler.** Then each way to change the count needs the same line, and Mark all as read or a new message is soon forgotten.
- **Always writing the brackets.** `(0) Ward office` calls the clerk for nothing.

React 19 has a second way: draw `<title>` anywhere in the component, and React puts it into the head for you. That is right here too. For most other things outside React there is no such tag, and the effect is the way.

## The whole solution

[[code-tabs]]
