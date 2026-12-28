## The idea

Some components are frames. A frame knows its border, its pin and its title, but it cannot know what will be put into it. So the parent writes the content between the tags, and React hands it over as the prop `children`. The frame only decides where it stands.

## Step by step

**1. Take it in the brackets,** next to the title:

```jsx
export default function PinnedNote({ title, children }) {
```

The name `children` is fixed. React fills it, and the parent does not write it as an attribute.

**2. Put it in its place.** That is one line, below the title:

```jsx
<h2>{title}</h2>
{children}
```

There is nothing more to do. `children` can be one paragraph, a list, or several elements one after another. React draws them all. It works for a note inside a note too, as that is only another component between the tags.

The button in "Dinner on the roof" belongs to the board. Your component never hears of it, and it still works, because you put the real element on the page and not a copy of its text.

A `<div>` around `{children}` is fine as well. Do not use a `<p>`: HTML does not allow a list or a second `<p>` in it. This page would still look right, but React warns about it while you develop.

## Common mistakes

- **`String(children)`.** Children are elements, not text. Made into text, an element reads `[object Object]`.
- **Above the title.** `{children}` appears exactly where you write it, so the order of the lines is the order on the page.
- **Only the first one.** With several elements, `children` is a list. `children[0]` shows the sentence about the dinner and loses the button. Hand over the whole of it.
- **Twice.** With `{children}` in a `<div>` and once more below it, each note says everything two times.

## The whole solution

[[code-tabs]]
