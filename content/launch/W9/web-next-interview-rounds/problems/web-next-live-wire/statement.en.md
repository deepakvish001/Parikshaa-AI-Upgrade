On race day the reporters of Nadipur Today send a line from the ghat every few minutes. Readers go back to the morning while new lines come on top.

**Build the page `/wire`, in `components/live-wire.tsx` and `app/wire/page.tsx`.** Today it shows five reports. Add files if you like.

| Request | Answer |
|---|---|
| `GET /api/wire?before=r13` | the reports right below `r13` |
| `GET /api/wire?after=r17` | the reports right above `r17` |
| `GET /api/wire?skip=5` | the reports from the sixth on |

Each answers with `{"items": […], "more": true}`: at most five reports, the newest first. `more`: there are others in that direction. `watchWire()` in `lib/wire-bell.ts` tells the browser how many reports are newer than a given one. Draw each report with `ReportLine` (an `<li>`).

**What the page does**

- **Start.** The server's HTML holds the newest five reports, as the wire stands at that moment.
- **Older reports** is a button below the list. It adds the next five. While they load, the button keeps its place and its name. Pressed again meanwhile, it sends no second request.
- **The end.** As soon as the last report is on the page, `That is the whole wire` replaces the button.
- **A load fails** when the wire room answers with status 503. Then `Could not load older reports` appears in an element with `role="alert"`, the list stays, and a button **Try again** stands in place of **Older reports**. It loads the same five, and then the alert is gone.
- **New reports** do not move the list. An element with `role="status"`, on the page from the start and empty, says `1 new report` or `3 new reports`. Only then the button **Show new reports** is there. It puts all of them on top, also twelve. Then the status is empty again.
- **Both ends work at the same time.** New reports may come, and be shown, while older ones load.

No report is on the page twice, and none is missing between the first and the last.

**To try it:** `POST /api/wire` with `{"time": "12:10", "ward": "Ghat", "text": "Tekdi wins"}` adds a report. `POST /api/wire/room` with `{"fail": 1}` lets the next load of older reports fail. `{"hold": true}` makes such loads wait until `{"hold": false}`. `{"reset": true}` brings this morning's wire back. `GET /api/wire/room` tells how often older reports were asked for. The bell and the new reports never fail.

Example: a reader opens `/wire`, then two reports arrive. **Older reports** still brings the sixth to the tenth report of the reader's own list, and the status still says `2 new reports`.
