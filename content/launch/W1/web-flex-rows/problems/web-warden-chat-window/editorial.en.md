## The idea

Build it from the outside in. Each box answers one question: **who gets the free space, and who may become smaller than its content?** In a chat window the answer to both is the message list. Everything else keeps its own size.

## Step by step

**1. The window.** A fixed height (not a least height) and a column. `.talk` takes what is left:

```css
.chat { display: flex; flex-direction: column; height: 100dvh; }
.talk { display: flex; flex: 1; flex-direction: column; min-height: 0; }
```

`min-height: 0` is the line people miss. A flex item refuses to be smaller than its content, so without it `.talk` stays as tall as all the messages and pushes the composer off the screen.

**2. The list scrolls.** Now it has a limit, so `overflow-y` has something to do:

```css
.messages { display: flex; flex: 1; flex-direction: column; overflow-y: auto; }
.day { position: sticky; top: 8px; }
```

A sticky box sticks inside its nearest scrolling box. That is now the list, not the page.

**3. The messages.** `align-self` picks the side and also stops the stretching, so a bubble is as wide as its words. `max-width: 80%` sets the limit, and `overflow-wrap: anywhere` lets a long link break.

**4. The composer.** `flex: 1` on the field, `flex: none` on the buttons, and `align-items: flex-end`, so the buttons stay at the bottom while the field grows.

## Common mistakes

- **`calc(100dvh - 173px)` for the list.** It is right until the field grows by a line. Then the composer slides out of the screen.
- **`align-items: center`.** It looks perfect with one line of text. Type three lines to see it fail.
- **Testing with short words only.** Real chats hold links.

## The whole solution

[[code-tabs]]
