## One pattern for all

`title` in a layout may be an object:

- `template: "%s · Raktdaan Camp"` puts the title of each page below in place of `%s`.
- `default` is for pages that have no title. It is needed as soon as there is a template.

The pages go on exporting a short text and know nothing of the pattern. Change the camp's name in one place, and every tab follows. If the name is glued on by hand, the page you did not think of goes without it.

## The template is for the pages below

A template works on the segments **under** its layout, not on the page in the same folder. The home page stands beside the root layout. Without a title it takes `default`, as we want here.

A page can step out: `title: { absolute: "…" }` is taken word for word.

## The icon

`icons: "/drop.svg"` becomes `<link rel="icon" href="/drop.svg">`. Files in `public` are served from the root of the site, so `public` never stands in an address. There is a second way without a line of code: a file named `icon.svg` in the folder `app`.

Metadata fields are not mixed with each other: a page that exports `icons` of its own replaces those of the layout, all of them.

[[code-tabs]]
