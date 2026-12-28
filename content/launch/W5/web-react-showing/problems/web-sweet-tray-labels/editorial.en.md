## The idea

A choice with `? :` always gives one of two things. Here there is only one thing, or nothing at all. For that JavaScript has `&&`: if the left side is false, the result is that `false`, and the right side is not looked at. If the left side is true, the result is the right side. And React draws nothing for `false`.

## Step by step

**1. Put the whole mark behind the condition.** Not only its text, the element too:

```jsx
{sugarFree && <span className="mark sugar">Sugar-free</span>}
```

When `sugarFree` is false, the braces hold `false`. There is no `span` on the page, so there is no pill and no gap.

**2. The same for the nuts, on a line of its own.**

```jsx
{nuts && <span className="mark nuts">Contains nuts</span>}
```

Two questions, two lines. So all four cases come out right without another word: both, only sugar-free, only nuts, none.

**3. Look at both counters.** The front one has no sweet that is sugar-free without nuts. The back one has: Stevia sandesh.

`{nuts ? <span …>…</span> : null}` is right as well. `null` also draws nothing. `&&` is just shorter.

## Common mistakes

- **`<span className="mark nuts">{nuts && "Contains nuts"}</span>`.** Only the text depends on the prop. The `span` is always there, and you see an empty brown pill on the jalebi.
- **`"No"` for false.** A label with `No` and `No` on it says nothing to a customer. What is not true is left out here.
- **One mark inside the other's condition.** If `sugarFree` is only asked where `nuts` is true, the sandesh loses its mark.
- **A long `? :` for both.** `nuts ? … : sugarFree && …` can never show two marks, and Anjeer roll needs two.
- **`false` in a text.** `String(nuts)` or a text in backticks turns `false` into a word of five letters, and React does draw words.

## The whole solution

[[code-tabs]]
