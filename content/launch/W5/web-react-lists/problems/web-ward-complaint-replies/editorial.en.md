## The idea

Ask of each thing the page remembers: who needs it? "Which card is open" is about all cards, so it belongs above them. A draft and the sent replies are about one card, so they stay in that card. Not everything has to move up.

## Step by step

**1. The board keeps one id.**

```jsx
const [openId, setOpenId] = useState(null);
```

A card is open when `complaint.id === openId`. A new id closes the old card by itself, and no code has to go round and shut the others. For a press on the open card the board sets `null`.

**2. The card keeps its draft.** The reply box is on the page only while it is open. When it goes, its state goes with it. The card is always there, so the text is safe one level up:

```jsx
<ReplyBox draft={draft} onDraft={setDraft} onSend={send} />
```

**3. Send does three things.** It adds the text to a new list, sets the draft to `""` and calls `onToggle()`, which closes the box. `trim()` comes first, so spaces alone stop there.

**4. `Draft kept` is no state.** It follows from two facts we have: the card is closed, and its draft is not blank.

## Common mistakes

- **An open flag in each card.** The cards know nothing of each other, and two stand open.
- **One draft on the board.** What you wrote to Imran now stands in the box for Rekha.
- **The draft in the box.** It is lost at each close.
- **`if (draft)` as the only test.** Three spaces are a text too.

**One thing left for later.** After Send the box is gone, and the keyboard's focus with it. A finished page would put the focus back on that card's Reply button. The chapter on refs shows how.

## The whole solution

[[code-tabs]]
