## The idea

An address like `timings.html` does not say where in the world the file is. It says: **start where I am, and look beside me.** So before you write an `href`, ask which file you are writing in, and where that file stands.

## Three roads

**1. Beside.** `index.html` and `timings.html` stand in the same place. The name alone is enough.

**2. Down into a folder.** From `index.html`, first go into `shelves`, then take the page:

```html
<a href="shelves/stories.html">Story books</a>
```

**3. Up again.** Now you write inside `shelves`. Beside you there is only `stories.html`. Two dots and a slash go one folder up:

```html
<a href="../index.html">Back to the front desk</a>
```

Look at the top of `stories.html`: its styles come from `../style.css`, by the same road. If a folder stands inside a folder, `../../` goes up twice.

You may also write `./timings.html`, where one dot means "here", or `/timings.html`, which starts at the top of the site. Both are right on this site.

## Common mistakes

- **The folder is left out.** `href="stories.html"` in `index.html` looks beside the front desk, and nothing is there.
- **No dots on the way back.** `href="index.html"` inside `shelves` looks for `shelves/index.html`. The first page seems fine, so people notice this one late. Click every link once, on every page.
- **A capital letter.** `Stories.html` may work on your own computer and break on the server.
- **`<a>` without `href`.** It is only plain words. You cannot click it, and the Tab key passes it by.

## The whole solution

[[code-tabs]]
