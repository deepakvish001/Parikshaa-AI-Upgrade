## An object in place of tags

In plain HTML the name of a page stands in `<title>`, inside `<head>`. In the App Router no page writes a `<head>`. A page or a layout exports `metadata`, and Next.js makes the tags from it: `<title>` from `title`, and `<meta name="description">` from `description`. It also changes them when a link is followed without loading the page.

## From the outside in

Next.js starts with the root layout and goes down to the page. Each step lays its own fields over the ones before. So the layout holds what is true for the whole site, and a page names only what is different. `/after` has a title of its own and keeps the description of the layout. A field that is there but empty counts as given: `description: ""` takes the layout's text away.

[[code-tabs]]

## Where it goes wrong quietly

- `metaData` or `Metadata` is just another constant. Next.js looks for the exact name and does not complain.
- `metadata` works only in server components. A page that starts with `"use client"` and exports it does not build.

A good title says what this page is about in a few words. People see it in the tab, in the history, in bookmarks and in search.
