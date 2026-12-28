## Following one request

Take the old phone's cookie and ask for `/desk` by hand, without following redirects. The answer is a `307` to `/sign-in`. Ask for `/sign-in` with the same cookie: a `307` to `/desk`. Two answers, and the circle is closed.

Now ask who sent each of them. The first came from the desk page: it read the store, and the session is gone. The second came from the proxy: it saw a cookie. So two places answer the same question, "is this person signed in?", and one of them only guesses. While everything goes well they agree. Once a session ends anywhere but in this browser, they disagree for ever.

## Who may say what

A missing cookie proves something: nobody can be signed in without it. So the proxy may send that person to `/sign-in`. A cookie that is there proves nothing. "You are signed in, go to the desk" may be said only by a place that reads the store, and that is the sign-in page itself. With this split no circle is possible, whatever the cookie holds.

[[code-tabs]]

## Three mends that do not hold

- **Read the store in the proxy.** The circle is gone, but the proxy runs before pages, and for prefetched links too, so every visit now pays for two reads.
- **Delete the cookie in the desk page.** While a page is drawn, cookies can only be read. Next.js throws an error, and the desk shows that instead. An action, a route handler or the proxy may change cookies.
- **Take the redirect out of the proxy and stop there.** Then a person who is signed in stands before the form again.

## One device, all devices

**Sign out** deleted the cookie and left the session open. That is why the count stayed at 2, and why a copy of the cookie still worked. `endSession` ends this one, `endSessionsOf` ends all of one person. The cookie is deleted as well, but only to keep the browser tidy.

## At work

You will meet this circle after every restart that loses sessions and after every change of a signing key. A good test takes one minute: put any word into the cookie and open both pages.
