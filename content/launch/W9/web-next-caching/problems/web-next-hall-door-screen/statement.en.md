**Change `app/today/page.tsx`** so that one slow number does not hold up the whole page. Today the screen of a camp says `Loading…` until the free beds are counted. The texts of the finished page stay as they are.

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
