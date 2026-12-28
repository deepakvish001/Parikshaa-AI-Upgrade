At a blood donation camp every donor gets something to eat before going home. Farida writes down what leaves the snack counter. The page already shows her register and its total. There is no way to add to it yet.

**In `app/page.tsx`**, put a form below the total with

- a text field with the label **Item**,
- a number field with the label **Packets**,
- a button **Add**.

Both fields are `required`, so the browser does not send an empty form.

**In `app/actions.ts`**, finish `addToRegister`. It runs on the server when the form is sent. It reads the two fields and keeps them with `addEntry(item, packets)` from `lib/register.ts`. Its last line, which has the page drawn again, is ready.

**Example.** The register starts with `Glucose biscuits: 24` and `Mango juice: 12`, and the page says `Packets given: 36`. Farida types `Bananas` and `30` and presses **Add**. The list gets a third line, `Bananas: 30`, and the total becomes `Packets given: 66`. The browser does not load the page again, and the entry is still there when she opens the page later.
