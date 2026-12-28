This form asks for the community hall. The office answers with faults of single fields, with a clash (the day is taken), or with a receipt. Now a refused request is lost without a word. **Change `hall-form.tsx`.** Keep the ids and labels of the fields.

- **While it waits**, the button is disabled and says `Sending…`. Neither Enter nor another press sends a second request.
- **Faults.** Each text from the server stands by its field in an element with the id `phone-fault` (field id, then `-fault`). The field has `aria-invalid="true"` and names that id in `aria-describedby`. The focus goes to the first field with a fault.
- **Clash.** The server's message stands in an element with `role="alert"`, and the focus goes to **Day in May**.
- **What the user wrote stays** in all four fields after faults and after a clash.
- **Receipt.** `Booked. Your receipt is CH-501.` with `role="status"`, and all fields are empty.
- Older faults, clash and receipt are gone when the next answer is there.

The page never reloads. The practice line holds each answer and counts the requests. Submit does not pass with a type error.

**Example.** Meera's request has phone `98`, day `17` and `250` guests. Two faults appear, the focus is in Phone, and `250` still stands in Guests.
