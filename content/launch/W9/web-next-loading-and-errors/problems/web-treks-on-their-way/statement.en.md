The page `/treks` waits for a list from the office. Whoever clicks **See the treks** stays on the old page for a while and clicks again, because nothing seems to happen.

**Write `app/treks/loading.tsx`**, the picture that a visitor sees while the treks are on their way. The page itself, `app/treks/page.tsx`, is ready. Look at it: your picture should have the same shape.

While the page waits, it shows:

- The heading `Treks`, as the finished page does.
- Under it the text `Loading treks…`.
- A grey list: an element with the class `board`, and in it **four** elements with the class `trek`. In each of them stands one element with the class `bar`. The styles are ready. The club has four treks each season.

Nothing on the page may jump when the treks come. The grey list must be exactly as high as the real one, 318 px, on a laptop and on a phone. The classes see to that, if the rows are like the real ones.

When the treks are there, the grey rows and `Loading treks…` are gone.

To try it slowly: `POST /gate` with `{"shut": true}` holds the list back, `{"shut": false}` lets it go.
