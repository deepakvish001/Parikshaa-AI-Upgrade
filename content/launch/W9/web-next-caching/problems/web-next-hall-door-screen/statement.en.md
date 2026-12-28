A screen at the door of the hall shows today's camp. Three of its four lines are known at once. The fourth takes a while: somebody has to walk through the hall and count the free beds. Today the whole screen says `Loading…` until that person is back.

Change `app/today/page.tsx`. The texts of the finished page stay as they are.

| Part | Text | Rule |
|---|---|---|
| Heading and hall | `The camp in Nashik` and `Town Hall, Gangapur Road` | Never change on the day. They are ready before the first visitor, and no visit reads them again |
| Greeting | `Welcome, Asha`, from the cookie `donor`; without it `Welcome, guest` | Belongs to one person. While it is not there: `Welcome` |
| Beds | `6 beds are free` | Counted anew for every visit. Meanwhile: `Counting the beds…` |

No part waits for another. In particular the greeting does not wait for the beds.

`/api/reads` shows how often the camp was read since the site was started.

**Example.** A guest opens `/today`. For a moment the page shows this, and then the last line becomes `6 beds are free`. `/api/meanwhile` gives the text that is there in that moment.

```
The camp in Nashik
Town Hall, Gangapur Road
Welcome, guest
Counting the beds…
```
