## Three callers, one read

The layout cannot hand the person to the page: in Next.js a layout passes no props to its `children`. So each place asks for itself. That is good code, as long as asking twice costs nothing.

React's `cache` does this. It wraps a function and remembers the answer **for one server render**. The first caller starts the read, and the others get the same promise, even while it is still running. When the page is finished, the memory is gone.

`cache` is called once, at the top of the file. Called inside a component, or once in each of three files, it makes a new memory each time, and you are back at three reads.

## The trap: a variable in the file

`person ??= load()` also gives one read, and with one tester it looks perfect. But the module lives as long as the server and serves everyone. Irfan opens the site and reads "Good morning, Meera Joshi".

Sharing only the running read is worse, because it is so rare. It goes wrong when two people ask within the same 80 ms: never on your laptop, every morning at nine for real readers. A `Map` by cookie keeps names apart, but it never learns that a session has ended, and it grows without end.

[[code-tabs]]

## Good to know

`cache` works while a page is drawn. In server actions and route handlers it remembers nothing, so there each call reads the store. And do not mix it up with `unstable_cache`, which keeps an answer for all visitors: that is right for headlines, wrong for a name.

Teams usually put `currentPerson` and the checks that depend on it into one small file, often called the data access layer.
