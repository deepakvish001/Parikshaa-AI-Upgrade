## The idea

A room can stand at any depth, and `plan.tsx` passes nothing down. So each room gives something to everything inside it: the trail so far and the closing time. A room reads what the nearest room around it gives, adds itself, and gives the result to its own children.

## Step by step

**1. What is there outside every room?** Nothing: no trail and no time. That is the default of the context, so the outermost room needs no special case.

```tsx
const AroundContext = createContext<Around>({ trail: [] });
```

**2. Read, then add.** `around` is what the outer room gives, `here` is what this room gives.

```tsx
const here: Around = {
  trail: [...around.trail, name],
  closes: closes ?? around.closes,
};
```

A new array each time. The outer room's array stays as it was, so the next room beside this one starts from the right trail.

**3. Give it to the children only.**

```tsx
<AroundContext value={here}>{children}</AroundContext>
```

`useContext` looks **above** the component. A room never reads the value that it gives itself. When the tag closes, the outer value counts again, and that is why Map gallery is back at 6:00 pm.

**4. The depth is in the trail already.** The trail around the outermost room has 0 names, so its heading is the first in the list `h2` to `h6`. `Math.min` stops at the last one. A component whose name is in a variable needs a capital letter: `<Heading>`.

## Common mistakes

- **Showing the own time but giving the old one.** Coin hall says 4:30 pm, and Copper coins in it says 6:00 pm.
- **One list outside the component.** `push` in it while drawing, and each room finds the names of its neighbours too. When the cellar opens later, the list is full of old names.
- **Only the parent's name in the context.** Right for two levels, wrong for the third.
- **No end at `h6`.** The browser draws an `h7` as plain text, and a screen reader finds no heading there.
- **Going through `children` to add props.** It breaks as soon as something else, like the box Upstairs, stands between two rooms.

## The whole solution

[[code-tabs]]
