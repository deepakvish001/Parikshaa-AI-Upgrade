**Build the live report page `/wire`, in `components/live-wire.tsx` and `app/wire/page.tsx`.** Readers go back to older reports while new ones arrive on top. Today it shows five reports. You may add files.

| Request | Answer |
|---|---|
| `GET /api/wire?before=r13` | the reports right below `r13` |
| `GET /api/wire?after=r17` | the reports right above `r17` |
| `GET /api/wire?skip=5` | the reports from the sixth on |

Each answers `{"items": […], "more": true}`: at most five reports, newest first. `more` means there are others in that direction. `watchWire()` in `lib/wire-bell.ts` tells the browser how many reports are newer than a given one. Draw each report with `ReportLine` (an `<li>`).

**What the page does**

- **Start.** The server's HTML holds the newest five reports, as the wire is at that moment.
- **Older reports**, a button below the list, adds the next five. While they load the button keeps its place and name; pressed again meanwhile, it sends no second request.
- **The end.** As soon as the last report is on the page, `That is the whole wire` replaces the button.
- **A load fails** when the server answers with status 503. Then `Could not load older reports` appears in an element with `role="alert"`, the list stays, and a button **Try again** replaces **Older reports**. It loads the same five, and the alert goes away.
- **New reports** do not move the list. An element with `role="status"`, on the page from the start and empty, says `1 new report` or `3 new reports`. Only then is the button **Show new reports** there. It puts all of them on top, also twelve, and the status is empty again.
- **Both ends work at the same time.** New reports may arrive, and be shown, while older ones load.

No report is on the page twice, and none is missing between the first and the last.

**To try it:** `POST /api/wire` with `{"time": "12:10", "ward": "Ghat", "text": "Tekdi wins"}` adds a report. `POST /api/wire/room` with `{"fail": 1}` makes the next load of older reports fail. `{"hold": true}` makes such loads wait until `{"hold": false}`. `{"reset": true}` brings the morning's wire back. `GET /api/wire/room` tells how often older reports were asked for. The count of new reports and the new reports never fail.

Example: a reader opens `/wire`, then two reports arrive. **Older reports** still brings the sixth to tenth report of the reader's own list, and the status still says `2 new reports`.
