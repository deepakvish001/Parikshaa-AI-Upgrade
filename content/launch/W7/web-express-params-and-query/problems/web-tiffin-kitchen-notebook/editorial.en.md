## The idea

`:day` stands for one part of an address, between two slashes. The notebook needs two more kinds of address: one where a part may be missing, and one where any number of parts may follow. Express 5 has a sign for each:

| Route | Fits | You get |
|---|---|---|
| `/menus{/:day}` | `/menus` and `/menus/monday` | `day` is `undefined` or `"monday"` |
| `/notes/*path` | one part or more after `/notes/` | `path` is a **list** of the parts |
| `/notes{/*path}` | `/notes` too | `path` is then `undefined` |

The list is the way through the notebook, one step for each name.

## Step by step

**1. The menu.** No day: send all. A day that is not there: `404`.

**2. Walk.** Begin at `notes`. For each name go one step in. Two things can stop you: you stand on a page already, or the section does not have that name.

**3. Look where you stand.** A text is a page, an object is a section. `Object.keys` gives its names. With no steps at all you still stand at `notes`, so `/notes` needs no code of its own.

## Common mistakes

- **`place[name] === undefined` as the test.** Every object also has names that nobody wrote, such as `constructor`. `Object.hasOwn` asks only for its own.
- **`Object.hasOwn` on a page.** A text has something of its own as well: `length`, and `0` for its first letter. So look for a page first.
- **`if (!place)`.** An empty text counts as false, and an empty page is still a page.
- **`path.split("/")`.** So it was in Express 4, where the rest was one text. In Express 5 each part is already read, and the `/` in "1/2 plate" is safe.

## The whole solution

[[code-tabs]]
