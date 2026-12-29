**`script.js` likho** taaki delete hui recipe thodi der wapas mil sake. Baaki files pakki. `time.js` me `SHOW_MS` 8000 ms. `5 seconds later` button ghadi aage badhata hai.

**`Delete`** us `<li>` ko turant hataye, focus `#title` par. `#message` `Dal dhokli deleted` (recipe naam), aur `#actions` do buttons ke saath dikhe.

**Ek waqt ek message**

- Koi dikh raha ho to naya wait kare. Delete ke order me aate hain.
- Har ek `SHOW_MS` tak. Phir agla turant, poore time ke saath.
- Koi na bache to `#message` khaali, `#actions` `hidden`.

**Time ruk jaata hai** jab pointer `#box` par **ya** focus andar ho, ruke pointer ke neeche aaya message bhi. Dono hat jaayen to phir poora `SHOW_MS`.

**Do buttons** dikh rahe message par, jo phir chala jaata hai:

| Button | Kya kare | Focus |
|---|---|---|
| `Undo` | row wapas | us row ka `Delete` |
| `Close` | recipe deleted rahe | `#title` |

- "Wapas" yaani list ka pehla order, is beech aur rows delete hui hon tab bhi.
- Message gaya to us delete ka undo nahi.

**Example.** `Dal dhokli`, phir `Aam ka achaar` delete. `Undo` `Dal dhokli` ko `Gajar halwa` aur `Methi thepla` ke beech rakhta hai, aur `Aam ka achaar deleted` aata hai.
