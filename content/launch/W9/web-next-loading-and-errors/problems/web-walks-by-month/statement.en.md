The page `/walks?month=may` lists the club's walks of one month. The guide who knows them is often somewhere in the garden, so the answer takes long. Two things annoy people:

- On the first visit the page stays white until the guide has answered.
- Someone clicks **June**. The heading and the walks of May stay, and nobody can tell whether the click has worked.

**Change `app/walks/page.tsx`.** The other files are ready. `WalkList` is a part that is not ready until the guide has answered.

- While the guide is looked for, the visitor has the heading `Walks in June` and the links to the months **already**. Only in the place of the walks the page says `Asking the guide…`.
- At **every** change of month the walks of the old month go **at once**. The new heading and `Asking the guide…` stand there until the new walks come.
- While waiting, another month can be chosen.
- When the answer is there, each walk is one `<li>`, and `Asking the guide…` is gone. The page is not loaded again.

To try it slowly: `POST /gate` with `{"shut": true}` holds the guide back, `{"shut": false}` lets the answer go. `GET /visit?path=/walks` shows what a visitor has first.
