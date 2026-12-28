Mr Pillai looks after the water of Sundarban Apartments. His page has the words and the numbers, but no bars and no total. HTML has three elements for this: `<meter>` for a level between two known ends, `<progress>` for work that moves towards its end, and `<output>` for a result the page works out.

**In `index.html`, put the right one of the three in each of the five marked places.** Give it the `id` written there, so that the label above it becomes its name.

1. `tank-a`: the level is `32`, a full tank holds `40`. Below `10` is an alarm, from `10` to `25` is a warning, above `25` is good, and `40` is the best.
2. `tank-b`: the level is `7`, the rest is as for `tank-a`.
3. `cleaning`: `3` of `5` steps are done.
4. `repair`: the work goes on, but nobody knows how much is done. The bar must say this, and not "nothing done".
5. `cost`: leave it empty. It must say which two fields it comes from: `tankers` and `rate`. `board.js` writes the total into it.

**Old browsers.** Inside each bar, write the same words as in the `<span>` above it. Only a browser that does not know the element shows them.

**Example.** With `2` tankers at `850` rupees, `cost` shows `₹1700`.
