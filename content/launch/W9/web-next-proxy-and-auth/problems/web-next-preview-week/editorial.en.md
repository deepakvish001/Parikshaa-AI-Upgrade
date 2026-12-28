## A page is many requests

A reader opens one address, but the browser then asks for a style sheet, some scripts and the logo. Without a `matcher` the proxy runs for each of them, files in `public/` too. If it redirects them all, the browser asks for CSS and gets the HTML of `/coming-soon`. The page arrives without colours and with a broken picture, and nothing in the server's log looks wrong.

## The way round for ever

`/coming-soon` must be open first of all. If it is redirected to itself, the browser gives up after about twenty rounds and says "too many redirects". Any rule of the kind "all but these go there" needs the place "there" on its list.

## Keep the list short and exact

The mistakes that no tester reports are the open doors. `pathname.includes("coming-soon")` lets a story through because of its name. A matcher that leaves out all of `api` is copied from many articles, and here it gives the unpublished headlines at `/api/stories` to anyone. So compare whole paths, and for a folder compare with its slash at the end.

You can also put the whole rule into the `matcher`, with `missing` for the cookie. Then the function only redirects. The matcher must be fixed text: Next.js reads it at build time and does not run it.

[[code-tabs]]

## In real projects

A cookie with the value `yes` keeps out the curious, not an attacker: anyone can write it by hand. Teams often use the password protection of their hosting company for a preview. Use `307` here, never `308`: a browser would keep the move and send readers to `/coming-soon` even after the opening.
