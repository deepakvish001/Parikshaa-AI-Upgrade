## The idea

The sign has two faces, and the prop `open` says which one is out. In the braces of JSX you can put anything that gives a value. An `if` gives no value, it only chooses which lines run. `open ? a : b` does give one: `a` when `open` is true, `b` when it is false.

## Step by step

**1. The big word.** The heading stays, only the text in it is chosen:

```jsx
<h2 className="now">{open ? "Open now" : "Closed"}</h2>
```

Say it aloud: "Open? Then Open now, otherwise Closed." You need not write `open === true`, because `open` is already true or false.

**2. The line below.** It hangs on the same condition, but each answer has a time from another prop:

```jsx
<p className="next">{open ? `Until ${closesAt}` : `Opens at ${opensAt}`}</p>
```

When the shop is open, people want to know how long. When it is closed, they want to know when to come back.

**3. Press all four buttons.** The shutter shows what is right. If it is down, the sign must say `Closed`.

You may also use `if`, only not inside the braces: above the `return` it can fill two variables, and the JSX then shows them. For one short text `? :` is easier to read, as you see the two answers side by side.

## Common mistakes

- **The two answers the wrong way round.** The first one, after `?`, is for true. In front of a closed shutter the sign then says `Open now`.
- **Only the big word changes.** At 11 pm the sign says `Closed` and `Until 10 pm`. Each text that depends on `open` needs its own choice.
- **Both times on the sign.** Two lines without a condition are both drawn, always. A choice shows one and leaves out the other.
- **`"Until 10 pm"` typed by hand.** It is right on Monday. On Sunday the shop shuts at 2 pm, and people come for nothing.

## The whole solution

[[code-tabs]]
