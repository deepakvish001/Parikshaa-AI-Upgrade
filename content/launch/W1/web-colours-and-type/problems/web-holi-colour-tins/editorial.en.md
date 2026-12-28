## The idea

A screen makes every colour from three lights: red, green and blue. Hex and `rgb()` both say how strong each light is. `hsl()` describes the colour in words closer to ours: which colour, how strong, how light. The browser turns all three into the same thing, so you can **copy a colour in the form you were given**. There is no need to convert it.

## Step by step

**1. Hex.** Put a `#` in front of the six digits. They are three pairs: `F4` is red, `C2` is green, `0D` is blue. Each pair counts from `00` (off) to `FF` (full, 255). Small and capital letters mean the same.

```css
.tin-haldi {
  background-color: #f4c20d;
}
```

**2. Amounts.** The same three lights, written in ordinary numbers from 0 to 255. The order is always red, green, blue:

```css
.tin-mehendi {
  background-color: rgb(24, 110, 62);
}
```

**3. Hue, saturation, lightness.** Hue is a place on a colour wheel from 0 to 360: 0 is red, 120 green, 240 blue, and 330 is a pink just before red. Saturation goes from grey to strong. Lightness goes from black (0%) to white (100%):

```css
.tin-gulal {
  background-color: hsl(330, 80%, 40%);
}
```

This form is handy when you need a lighter or darker sister of a colour: change only the last number.

**4. Two properties, two jobs.** `background-color` paints the box. `color` paints the words. `color` is also passed down to the elements inside, so one line on the tin reaches the name, the weight and the price.

## Common mistakes

- **Text and background exchanged.** The page still looks coloured, so it is easy to miss. `color` never means the box.
- **A digit lost.** `#1f3fa` has five digits. That is no colour, and the browser drops the whole line without a word: the tin stays grey. When one colour is missing, count its digits.
- **Saturation and lightness exchanged.** `hsl(330, 40%, 80%)` is a pale, dusty pink. The order is in the name: h, s, l.
- **Colouring only the name.** The other words then stay grey. Put `color` on the tin and let it pass down.

## The whole solution

[[code-tabs]]
