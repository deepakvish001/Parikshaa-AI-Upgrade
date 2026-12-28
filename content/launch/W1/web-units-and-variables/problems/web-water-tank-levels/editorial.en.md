## The idea

A per cent alone means nothing; it is always a part **of something**. In CSS that something is a measure of the box around the element. The one question to ask is: *per cent of what?* The answer depends on the property.

| Property | Counts from the box around: |
|---|---|
| `height` | its height |
| `width` | its width |
| `padding`, `margin`, all four sides | its **width** |

## Step by step

**1. The water.** Its box is the tank, and the tank has a height of its own:

```css
.level-75 {
  height: 75%;
}
```

In the tank of 240px that is 180px, and in the watchman's tank of 96px it is 72px. One rule serves both, because it never mentions px.

**2. The pipe.** It lies on `.roof`, which is a little narrower than the house. So `width: 80%` is 80% of the roof, not of the house or the screen. The nearest box around decides.

**3. The name.** `.plate` stands directly in `.house`:

```css
.plate {
  padding: 5% 10%;
}
```

On a house 280px wide this is 14px above and below and 28px at the sides. The first number also counts from the width. That sounds strange, but it has a use: the height of a box usually grows with what is in it. If the padding counted from that height, more padding would make the box higher, and that would make more padding, without end. The width is known first.

## When a height in per cent does nothing

`height: 75%` needs a parent whose height is known. Take away the height of `.tank`, and the browser has nothing to count from; it treats the 75% as `auto` and the water disappears. When a per cent height seems dead, look at the parent first.

## Common mistakes

- **Sums done by hand.** 180px, 64px and 16px are right for three tanks on one screen. The low tank looks full to the brim, and on a phone the tall ones are wrong too.
- **Top padding taken for a part of the height.** Someone sees a plate about 60px high, wants 14px, and writes 25%. But 25% here means a quarter of the width of the house: 70px.
- **`vw` for the pipe.** It counts from the screen. When four houses become two in a row, the roof changes in another way than the screen does.

## The whole solution

[[code-tabs]]
