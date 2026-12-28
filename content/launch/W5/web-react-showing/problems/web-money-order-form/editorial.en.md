## The idea

Both parts "go away", but they do not mean the same thing. An input keeps what a person types in the page itself, in its own element. So the question is: may that element go?

- The message must come back as it was. Its element has to **stay**, only out of sight.
- The secret must be gone. Its element has to **leave**, and the word leaves with it.

## Step by step

**1. Fold the message.** The HTML attribute `hidden` takes true or false from a prop:

```jsx
<div className="message-part" hidden={!messageOpen}>
```

React changes only this attribute. The two fields stay the same elements, so their text stays. The browser does not draw a hidden part, and the Tab key does not stop in it. As the fields are still in the form, Hand over sends them.

`style={{ display: messageOpen ? "grid" : "none" }}` does the same job.

**2. Take the secret out.**

```jsx
{secretWanted && (
  <div className="secret-part">…</div>
)}
```

When `secretWanted` is false, React removes the elements. With the next tick it makes new ones, and a new field is empty.

## Common mistakes

- **`&&` for both parts.** It looks right until somebody folds the message. The fields are thrown away, and `Happy birthday` with them.
- **`hidden` for both parts.** The word `mango` is out of sight and still on the page. It comes back with the next tick, and Hand over sends it to the clerk.
- **The two the wrong way round.** Then both rules are broken at once: the message is lost and the secret is kept.
- **Folding with `opacity: 0` or `height: 0`.** The eye sees nothing, but the Tab key still walks into the fields, and a person types into a place that nobody can see.

## A rule to keep

Ask what should happen to the things inside. If they must be kept, hide. If they must be forgotten, do not render. For plain text without fields, both ways look the same, and `&&` is the usual one.

## The whole solution

[[code-tabs]]
