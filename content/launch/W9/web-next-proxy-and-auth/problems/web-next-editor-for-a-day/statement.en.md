At Nadipur Today reporters write and editors publish. Meera is a reporter, but today she is an editor, because Lata is short of hands. In the evening the office takes the role back. Meera stays signed in all day.

Today everyone at `/desk` can publish, and so can anyone who calls the API. **Let only editors publish, at the desk and in the API.** Begin in `lib/publishing.ts`; the action, the desk, its list and the API's route are open too.

What counts is the role a person has **at the moment of publishing**. `findUser` in `lib/users.ts` knows it. A new role counts at once, in both directions, without signing in again.

**The desk.** Reporters see the waiting stories without any **Publish** button. When a person presses **Publish** on an old page and is no editor any more:

- nothing is published,
- `Only editors may publish` appears in an element with `role="alert"`,
- the **Publish** buttons go away without a page load, and the message stays.

**`POST /api/stories/[id]/publish`**, checked in this order:

| Case | Status | Answer |
|---|---|---|
| nobody signed in | `401` | `{"error":"Sign in first"}` |
| not an editor | `403` | `{"error":"Only editors may publish"}` |
| no such story | `404` | `{"error":"No such story"}` |
| editor | `200` | `{"id":"school-bus","published":true}` |

To try it, open `/as/lata`, `/as/meera` or `/as/irfan` (a reporter). The office changes a role with `POST /api/office/roles`, which is ready:

`{"person":"meera","role":"reporter"}`

**Example:** Meera has `/desk` open. The office sends this line. She presses **Publish** at "Nine boats enter the race", reads the message, and the story is not on the front page.
