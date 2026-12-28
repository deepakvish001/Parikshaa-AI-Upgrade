## A frame with gaps

With `cacheComponents` a page is not either static or dynamic. Next.js draws at build time whatever it can, and that is the **frame**: here the heading, the hall and both fallbacks. The frame is sent to every visitor at once. The gaps are filled in the same answer, each when its part is ready. This is called partial prerendering.

`<Suspense>` is where a gap begins. It decides two things: what is shown meanwhile, and **what waits together**. In the first version everything stood in one gap, so the slowest line held up the other three.

## Three parts, three kinds

- **The camp** is the same for everybody. `"use cache"` works on a component too, and keeps what it has drawn. So it belongs to the frame.
- **The greeting** reads a cookie. That is known only when somebody comes, and it holds for this person alone. It is never kept, but it is quick.
- **The beds** must be right now. `connection()` says that they wait for the visitor.

Put both of the last two into one gap, and the greeting waits 300 ms for a number that it does not need.

[[code-tabs]]

## A good fallback

It has about the size of what will come, so that nothing jumps. And it says what is going on: `Counting the beds…` tells more than `Loading…`.
