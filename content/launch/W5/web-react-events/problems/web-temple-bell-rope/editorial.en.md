## The idea

A function is a value, like a text or a number. You can hand it to somebody who will call it later. `onClick` wants exactly that: a function which React keeps, and calls when the click comes. The brackets `()` mean "do it now". Without them you only say which function it is.

## Step by step

**1. Take the function from the props.** The page hands down `onRing` next to the name:

```jsx
export default function BellRope({ bell, onRing }) {
```

**2. Give it to the button.**

```jsx
<button type="button" className="rope" onClick={onRing}>Ring the {bell}</button>
```

There are no brackets after `onRing`. While the component is drawn, nothing rings. At each click React calls the function once.

**3. Two bells need nothing more.** The page gives each `BellRope` its own `onRing`, so each button rings its own bell. The component does not know about the board at all.

You can also write `onClick={() => onRing()}`. This is a new small function that calls `onRing` when it is called itself. It is right too, and just longer here.

## Common mistakes

- **`onClick={onRing()}`.** This calls the function while the page is drawn. The board shows 2 rings before anybody came. The button gets what the call gave back, which is `undefined`, so a click does nothing.
- **`onClick={() => onRing}`.** Now the click runs a function that only names `onRing` and never calls it. Nothing rings.
- **A `span` in place of the button.** The mouse works, but Enter and Space do nothing. A real `button` brings them for free.

## The whole solution

[[code-tabs]]
