## The request, from anywhere

`unitForVisitor()` gets no argument, and still knows who is asking. `cookies()` and `headers()` from `next/headers` give the request that is being answered at this moment. So one function serves the page and the handler, and both always agree. Since version 15 the two return promises, so they are awaited.

This has a price: a page that reads the request cannot be drawn when the site is built. Next.js notices it and draws the page for each visitor.

## Whom to believe

A cookie comes from outside, like a body. Anybody can write `unit=parsec` into it. `isUnit` lets two words through, and the same test serves for the body of `PUT`.

A choice made by the person counts more than a guess from their language. And the language is a list, sorted by what the person likes best: `en-IN,en-US;q=0.8` comes from somebody in India, where American English is only the second choice.

## Writing a cookie

Three words make the cookie useful:

- `path: "/"`: without it, a browser sends the cookie only to addresses below `/api`, and the page never sees it. `cookies().set` puts it there by itself; a header written by hand does not.
- `maxAge`: without it, the cookie is gone when the browser is closed.
- `httpOnly`: scripts in the page cannot read it. Nobody there has to.

Only a handler, an action or the proxy can write one. While a page is being drawn it is too late, since the headers may be on their way.

## A handler or an action?

The buttons on the page use a server action, the watch uses a handler. Both write the same cookie. How to choose:

- **An action** for what your own pages do: a form, a button. There is no address to invent and no JSON to check, and the page is drawn again with the answer.
- **A handler** when the one who calls is not your page: a watch, a phone app, another company's server. It also is the way for files and for everything that needs an exact status.

A handler that only your own form uses is mostly work for nothing. An action that a watch should call does not work at all, since its address changes with each build.

[[code-tabs]]
