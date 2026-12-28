Reporters of Nadipur Today keep their unfinished stories at `/drafts`. This morning Irfan read out a sentence from Meera's draft, although the site "has a check". It has two: `proxy.ts` asks for a cookie, and the layout of `/drafts` asks who is signed in.

**A draft may be read and thrown away only by the reporter who wrote it (`reporterId`).** Make it so, in `lib/drafts.ts` and wherever else you need. The proxy, the layout and `lib/draft-store.ts`, the raw store, stay as they are. `currentPerson()` in `lib/person.ts` gives the reporter who is signed in, or `null`.

| Request | Own draft | Colleague's draft, unknown id |
|---|---|---|
| `/drafts/[id]` | the draft | `404`, page "No such draft" |
| `GET /api/drafts/[id]` | `200` with `id`, `title`, `text` | `404` with `{"error":"No such draft"}` |
| `DELETE /api/drafts/[id]` | `204`, the draft is gone | the same `404`, the draft stays |

- `/drafts` lists only one's own drafts. With none it says "You have no drafts."
- Nobody can tell from an answer whether a colleague has a draft at this address.
- Without a session, or with one that has ended, the API answers with the same `404`.
- **No answer holds the title or the text of a draft that is not the reader's own.** This means everything the server sends, not only what is seen.

To try it, open `/as/meera`, `/as/irfan`, `/as/lata` or `/as/nobody`.

**Example:** Irfan opens `/drafts/ferry-fares`, a draft of Meera, and gets "No such draft". Meera reads it as before.
