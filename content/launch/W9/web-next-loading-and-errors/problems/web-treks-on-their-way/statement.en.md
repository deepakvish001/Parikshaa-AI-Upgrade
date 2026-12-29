**Write `app/treks/loading.tsx`, what a visitor sees while the trek list is loading.** The page `app/treks/page.tsx` is ready; your loading view must have the same shape. Today a visitor who clicks **See the treks** seems to stay on the old page and clicks again.

While the page waits it shows:

- The heading `Treks`, as the finished page does.
- Under it the text `Loading treks…`.
- A grey list: an element with the class `board`, holding **four** elements with the class `trek`. Each holds one element with the class `bar`. The styles are ready. The club has four treks each season.

Nothing may jump when the treks arrive: the grey list must be exactly as high as the real one, 318 px, on laptop and phone. The classes do that if the rows are like the real ones.

When the treks are there, the grey rows and `Loading treks…` are gone.

To try it slowly: `POST /gate` with `{"shut": true}` holds the list back, `{"shut": false}` lets it go.
