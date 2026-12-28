## The idea

A number field has one state that no number can describe: it is empty. If you keep only a number, you must choose one for the empty field, and 0 is already taken by a new meter. So keep the text of the field. Turn it into a number only where you calculate.

## Step by step

**1. Keep both texts.** `""` means that nothing is written.

```jsx
const [last, setLast] = useState("");
const [present, setPresent] = useState("");
```

**2. Ask whether something is missing.** This is a question about text, so `"0"` is not empty.

```jsx
const empty = last === "" || present === "";
```

**3. Now calculate.**

```jsx
const units = Number(present) - Number(last);
const ready = !empty && units >= 0;
```

`Number("0450")` is 450, so zeros in front do no harm. While a field is empty, `units` holds a number that means nothing. That is fine, because nobody shows it unless `ready` is true.

**4. Choose the note.** Ask about empty fields first. An empty present reading would otherwise count as 0, and the slip would say that it is below the last one.

**5. Show the number or the dash.**

```jsx
{ready ? units : "–"}
```

## Common mistakes

- **`setLast(Number(event.target.value))`.** `Number("")` is 0. You empty the field and a 0 jumps into it.
- **No question about empty fields.** The slip says `0` units and `₹50` before anybody has written a reading.
- **`!Number(last)`.** This is true for an empty field, but for 0 as well. The new meter never gets its slip.
- **`present < last` with two texts.** Texts are compared letter by letter, as in a dictionary. `"1020"` comes before `"980"`, because 1 comes before 9. It goes well as long as both readings have the same number of digits, so you notice it late.

## The whole solution

[[code-tabs]]
