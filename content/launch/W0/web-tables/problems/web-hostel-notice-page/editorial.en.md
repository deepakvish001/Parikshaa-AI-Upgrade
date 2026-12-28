## The idea

An element is chosen by what the content **is**, not by how it should look. Looks are the work of CSS. So ask how a reader finds one fact.

- `A torch with a full battery` is complete alone. That is a list item.
- `5 to 7` alone means nothing. You need `Friday` and `Morning`. A fact with two addresses lives in a table.

This matters to people who listen. Most screen readers announce a table with its rows and columns, and then read it cell by cell. For three things to pack, that is only noise.

## Step by step

**1. Keep ready.** Bucket, bottles, torch: change the order and nothing is lost. So it is a `<ul>`, and the dashes go away. CSS draws the marks.

**2. Hot water.** Here the order is the message. Opening the tap before the light is green gives cold water. An `<ol>` says that, and it counts by itself:

```html
<ol>
  <li>Put the bucket under the tap</li>
  <li>Turn on the geyser</li>
</ol>
```

**3. Water timings.** Days go down the side, parts of the day go on top. Both are headers:

```html
<tr>
  <th scope="row">Friday</th>
  <td>5 to 7</td>
  <td>No water</td>
  <td>8 to 9</td>
</tr>
```

The warden typed Friday's evening first. In a list nobody notices. In a table each time has its own column, so you must read the word before the time.

## Common mistakes

- **Copying the times from left to right.** Friday then has water from 8 to 9 in the morning, and students wait at a dry tap.
- **A `<ul>` for the steps.** It looks tidy, but it says "any order is fine".
- **Typing `1.` inside an `<ol>`.** The number then comes twice, and a new step in the middle makes the typed ones wrong.
- **An empty cell on Friday afternoon.** Is there no water, or did somebody forget? Write `No water`.

## The whole solution

[[code-tabs]]
