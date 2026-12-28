## The idea

When two rules set the same property on the same element, only one can win. The browser does not guess: it counts. So before you change anything, find the winner and count both sides.

## Step by step

Write the count as three numbers: ids, classes, tags.

| Fight | Loser | Winner |
|---|---|---|
| Stamp | `.expired` is 0, 1, 0 | `#passes .stamp` is 1, 1, 0 |
| Tag | `.first` is 0, 1, 0 | `.tag` is 0, 1, 0, but later |
| Note | `main ul li article p em` is 0, 0, 6 | `.note em` is 0, 1, 1 |

**1. The stamp.** The winner has an id, so we need one too. `#passes .expired` is 1, 1, 0. Now both are equal, and `style.css` comes later:

```css
#passes .expired {
  color: rgb(176, 26, 40);
}
```

**2. The tag.** Nothing is wrong with the selector. The two are equal, so the order decides. Move the `.first` rule below the `.tag` rule: first what is true for all, then the special case.

**3. The note.** Six tags look strong, but the numbers are compared from left to right, and one class beats any number of tags. `.note em` is shorter, equal to the rule in `base.css`, and later.

## Common mistakes

- **`!important`.** It wins today. The next person needs it as well, and soon the counting helps nobody.
- **`.pass .stamp.expired`.** That is 0, 3, 0. Against 1, 1, 0 it loses at the first number.
- **`#passes .stamp` in red.** It wins, but on the valid passes too. Keep the class that says why the stamp is red.
- **Choosing the second pass by its place.** It stays red after it is renewed.

In the browser's developer tools, the losing line is shown crossed out. Look there first.

## The whole solution

[[code-tabs]]
