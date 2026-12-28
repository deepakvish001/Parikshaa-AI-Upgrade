## The idea

There are two ways to make something see-through, and they answer different questions. A **see-through colour** changes one paint: here the background, and nothing else. The property `opacity` changes the **finished element**, with everything that is inside it. The caption needs the first, the photo that is away needs the second.

## Step by step

**1. Only the panel's paint.** Write the same colour with a fourth number, its alpha. `#20160e` is 32, 22, 14 in decimal:

```css
.caption { background: rgb(32 22 14 / 70%); }
```

70% is how solid the paint is, so 30% of the photo comes through. The words have a paint of their own in `color`, and it is still fully solid. The older way of writing, `rgba(32, 22, 14, 0.7)`, means the same.

**2. The whole drawing.** The picture is made of many shapes: sky, river, sail, boat. You want to fade them together, as one finished picture:

```css
.on-loan .picture { opacity: .35; }
```

**3. Put it on the right element.** `opacity` on `.on-loan` would take the card, the caption and the stamp along. The picture and the caption are neighbours inside the card, so fading one leaves the other alone.

## Why a child cannot undo it

The browser first draws an element with all its children, and then makes the result see-through. A child with `opacity: 1` is fully solid inside a picture that is then faded anyway. So the only way out is to choose a smaller element, or to use a see-through colour.

## Common mistakes

- **`opacity: .7` on the caption.** The panel looks right, but the letters are now 70% solid too, and the rails run through the words.
- **The number the wrong way round.** Alpha says how much paint there is, not how much shows through. With 30% the panel almost disappears, and pale words stand on a pale photo.
- **Fading everything inside the card.** `.on-loan > *` also reaches the caption and the stamp, the two things that explain why the photo is pale.
- **Forgetting that other photos use the class too.** `.picture` alone fades the whole room.

## The whole solution

[[code-tabs]]
