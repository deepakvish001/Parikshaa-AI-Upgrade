## Once for the script, each time for the strip

There are two jobs here. The script has to **run once**. The weather has to be **drawn for every strip**, and a strip is made anew each time the reader comes to its page.

`Script` from `next/script` keeps them apart. It remembers the addresses it has loaded, so a second strip brings no second run. And it has two moments you can use:

- `onLoad` comes when the script has loaded. That is once.
- `onReady` comes after that load, **and again each time the component appears** later.

With `onLoad` everything looks right at your desk: you open the page and see the weather. A reader who goes to the notices and comes back finds `The weather is coming`, for ever. Such a report often comes with the words "only sometimes, and a reload helps". That is a good sign of code that runs once where it should run each time.

Adding a script tag by hand in an effect gives the opposite fault. Every strip is filled, and every strip costs one more run.

## After the page

`strategy` says when a script comes. The default, `afterInteractive`, loads it after the page has begun to answer to clicks. A plain script tag stands in the HTML, and the browser stops there until the partner has answered. If the partner is slow one morning, so are you. For things that nobody misses, such as a chat box, `lazyOnload` waits even longer, until the browser has nothing else to do.

`onLoad` and `onReady` are functions, so they work only in a client component.

[[code-tabs]]

At work, also give `onError` a text such as "No weather right now". A partner's server is down more often than yours, and then the strip should not promise anything.
