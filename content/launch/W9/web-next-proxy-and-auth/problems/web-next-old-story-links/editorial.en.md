## One file in front of the site

`proxy.ts` stands beside the `app` folder. Next.js calls its function before it looks for a page, so it can answer for addresses that have no page at all. Up to version 15 the file was called `middleware.ts`. Version 16 renamed it, and most articles still use the old name.

## Redirect or rewrite

A **redirect** is an answer to the browser: ask again, over there. The address bar changes. `NextResponse.redirect` sends `307` unless you give a status, and `307` means "for now". With `308` browsers and search engines remember the new address. That is right here, but a wrong `308` is hard to take back, because browsers keep it.

A **rewrite** happens inside the server. The browser asked for `/mela`, gets the mela page, and never learns the longer address.

## The traps

`pathname` holds no query. If you build the new address from it alone, `?from=chat` is gone, and the desk can no longer count where its readers come from. Nobody sees an error.

`startsWith("/news")` also catches `/newsletter`, and that page goes missing without a word. The slash at the end, `/news/`, makes it one whole piece of the path.

The header belongs on two kinds of answer. `rewrite` and `next` both give back a response, so choose the response first and set the header once, in one place.

[[code-tabs]]

## In real projects

Moves that never change usually stand in `redirects` in `next.config.ts`, with no code to run. A proxy is for moves that need a decision for each request.
