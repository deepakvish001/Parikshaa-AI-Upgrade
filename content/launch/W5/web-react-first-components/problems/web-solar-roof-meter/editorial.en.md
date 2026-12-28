## The idea

Most of a page's look belongs in the style sheet. A width that comes from data cannot stand there, because the style sheet does not know the number. For that there is `style`, and in JSX it takes an object: names on the left, values on the right.

## Step by step

**1. The two pairs of braces.** The outer pair says "JavaScript starts here", as with any value in JSX. The inner pair is an ordinary object.

```jsx
<div className="track" style={{ width: 280 }}>
```

React adds `px` to the plain number, so the track is 280 pixels wide.

**2. The bar.** A percentage is not a number of pixels, so it has to be text. Put the number and the sign together:

```jsx
<div className="bar" style={{ width: `${today.percent}%`, backgroundColor: today.colour }}></div>
```

`today.percent + "%"` gives the same text.

**3. Read the data inside the function.** The function runs each time the page is drawn, so it finds the new day.

## Common mistakes

- **`width: today.percent`.** React reads 62 as 62 pixels, not as 62%. The bar is there and it grows with the number, so this is easy to miss. On Thursday, at 100, it fills only about a third of the track.
- **`color` for the background.** `color` paints the text, and the bar has none. It stays invisible.
- **Making the style once, above the function.** That line runs a single time, when the file loads. The name changes to Tuesday and the bar still shows Monday.
- **Typing `"62%"` by hand.** Right on Monday only.

A name with a hyphen in quotes, `"background-color"`, happens to work in the browser, but React in development warns about it. Keep to `backgroundColor`.

## The whole solution

[[code-tabs]]
