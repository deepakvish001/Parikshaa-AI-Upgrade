**Change `app/walks/page.tsx` so that the page of one month's walks, such as `/walks?month=may`, shows at once what it can while the walks load.** The guide's answer takes long. Today the first visit stays white, and after clicking **June** the walks of May stay. The other files are ready; `WalkList` is a component that is not ready until the guide has answered.

- While the guide is being asked, the visitor **already** has the heading `Walks in June` and the month links. Only in place of the walks does the page say `Asking the guide…`.
- At **every** change of month the old month's walks go **at once**. The new heading and `Asking the guide…` stand there until the new walks come.
- While waiting, another month can be chosen.
- When the answer is there, each walk is one `<li>` and `Asking the guide…` is gone. The page is not reloaded.

To try it slowly: `POST /gate` with `{"shut": true}` holds the guide back, `{"shut": false}` lets the answer go. `GET /visit?path=/walks` shows what a visitor has first.
