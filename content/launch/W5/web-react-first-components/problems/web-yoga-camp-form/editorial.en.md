## The idea

JSX is not HTML in a string. It is part of the JavaScript file, and it is turned into JavaScript before the browser sees it. That is why it is stricter than HTML and why a few names differ.

## Step by step

**1. Close what is open.** HTML allows `<br>` and `<input>` to stand alone. JSX does not, because it could not tell where the element ends. A slash before the last bracket closes it:

```jsx
<input id="camper" name="camper" type="text" required />
```

There are four such tags here: one `br`, one `hr` and two `input`. After them the file builds and the page appears.

**2. Change the two names.** `class` and `for` are words with a meaning of their own in JavaScript, so React took the names `className` and `htmlFor`:

```jsx
<label htmlFor="camper">Your name</label>
```

The page gets an ordinary `class` and an ordinary `for`. The style sheet needs no change.

## Common mistakes

- **Stopping when the page appears.** With `class` and `for` left in, this page even works. React in development complains about each one, and code editors mark them. Our check reads the file for that reason.
- **Writing `htmlfor` or `classname`.** Capital letters count. React does not know the small spelling, so the label is tied to no field and a click on its words does nothing. Nobody sees it until somebody clicks.
- **Throwing the hard tag out.** Without `<br />` the error is gone, but the time and the note about the shawl run together in one line.

`<input></input>` is right as well. The short form is what people write.

## The whole solution

[[code-tabs]]
