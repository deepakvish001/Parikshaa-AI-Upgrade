## The idea

A flex row has some free space, and the question is who gets it. `justify-content` shares it among **all** the children. Here one place should get all of it: the place just before `Log out`. An `auto` margin does exactly that. It says "give me whatever is left".

## Step by step

**1. The row.** First bring everything to the left, on one level:

```css
.bar {
  display: flex;
  align-items: center;
  gap: 12px;
}
```

Children of a flex row start at the left by themselves. The free space now lies behind `Log out`.

**2. Move the free space.**

```css
.logout {
  margin-left: auto;
}
```

The margin at the left of the button takes up all the free space, so the button is pushed to the right end. On a small phone little is left, and the margin is just small. It never becomes negative.

**3. Why both bars work.** The rule names the button by its class. It does not know how many links come before it, nor how wide they are. A fourth link next year needs no new CSS.

## Common mistakes

- **`justify-content: space-between`.** It works with two children. With five, the links are spread over the whole bar.
- **The auto margin on the brand.** The free space then lies after the brand, and the links go to the right as well. Put it where the empty part should be.
- **Counting: `:nth-child(5)`.** True in one bar, false in the other.
- **`flex: 1` on the last link.** It looks right, but the link now covers the empty part, and a click there opens it.

## The whole solution

[[code-tabs]]
