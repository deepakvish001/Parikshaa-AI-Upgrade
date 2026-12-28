A shop licence takes a form in three steps. Now only the first is there. **Build the flow in `licence-form.jsx`.** The steps, their labels and error texts are in `steps.js`, and `StepField` draws one field. These files are fixed.

- **One step at a time** is on the page, with its title as heading. In the list on top, only the open step has `aria-current="step"`.
- **Next**, or Enter in a field, checks this step. If a field is wrong, the step's errors show and the focus goes to the first wrong field. An error goes once its value is right. A step always opens without errors.
- If all is right, the next step opens, and after the third **Review**.
- **Back** (steps 2 and 3) checks nothing. All that was written stays.
- **Review** shows every label with its value, and three buttons: **Change the shop**, **Change the owner**, **Change the place**. Each opens its step without Back. There **Next** checks too, and leads straight back to Review.
- **Send the form** on Review leaves the heading `Form sent`, no list, and `#receipt`.
- **Focus:** whatever opens next, its heading has the focus. The page never loads again.

**Example.** With Asha Sweets, Sweets, Asha Rao, 34, Mall Road and 208001 the receipt says `Asha Sweets (Sweets), PIN code 208001. We will write to Asha Rao.`
