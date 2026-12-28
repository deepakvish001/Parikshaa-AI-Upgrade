In Tapti Hostel the lights go out, the phone rings, and a complaint half written is gone. **Write `script.js`** so that the draft comes back.

The form has three fields: **Room** (`room`), **What is wrong** (`kind`, a list) and **Tell us more** (`details`).

- **While someone writes:** at every key, and at every choice in the list, save all three fields in `localStorage` under the key `complaint-draft`. The text is JSON made by `JSON.stringify`, with the names `room`, `kind` and `details`. The panel "Saved on this phone" shows it.
- **When the page opens:** a saved draft fills in all three fields. With no draft the form is empty and there is no error.
- **When it is sent:** `#status` says `Complaint sent for room B-214` (with the room written), the fields are emptied, and the draft is removed, **the key itself** and not only its text.

In Studio's preview, saved things last only until the page is opened again. Submit really leaves through the link "Notice board" and comes back.

**Example.** Room `B-214`, Water or tap, `Tap leaks`. The panel shows `{"room":"B-214","kind":"water","details":"Tap leaks"}`. After a look at the notice board, all three are still in the form.
