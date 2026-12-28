## The idea

Someone with a mouse sees the whole page and goes straight to the match. Someone with a keyboard or a screen reader goes through it from the start. Three small things in the HTML give them the same shortcut: a link past the menus, a name for each menu, and a mark on the page they are on.

## Step by step

**1. A link past the menus.** It stands before everything else in the `<body>`, so it is the first stop of Tab. It leads to an `id` on the same page:

```html
<a class="skip" href="#fixtures">Skip to fixtures</a>
…
<main id="fixtures">
```

The browser does more than scroll. It also remembers this place as the starting point for the next Tab. So Tab then goes to the first link after the start of the `<main>`.

**2. A name for each menu.** `aria-label` gives a name that only a screen reader hears. For the teams, the word is on the page already, so the `<nav>` can point at it:

```html
<nav class="menu" aria-label="Main menu">
<nav class="teams" aria-labelledby="teams-title">
  <p id="teams-title">Teams</p>
```

`aria-label="Teams"` is just as right here.

**3. The current page.** `aria-current="page"` stands on the link itself. The screen reader says "current page", and the CSS uses the same attribute to colour the link. The eye and the ear can never get different answers.

## Common mistakes

- **A target that is not there.** `href="#fixtures"` with only `class="fixtures"` on the `<main>` shows no error, but nothing moves. It must be an `id`.
- **The link after the menu.** Then it saves only the second menu.
- **A class for the current page.** `class="current"` can be coloured, but nobody hears it.
- **"Main navigation" as a name.** `<nav>` already says what it is, so the listener hears "Main navigation, navigation".

## The whole solution

[[code-tabs]]
