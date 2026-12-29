**Repair `index.html`.** The page has two forms: **Check status** and the long application. Keep every label, hint, `id`, value and button text. The clerk reports:

1. Nothing happens on **Send application**.
2. The browser lets an empty application through. It should hold it back and go to the first empty field.
3. **School code** refuses `DWD-118`. A right code is: 3 capital letters, a hyphen, 3 digits, nothing more.
4. A student can choose **At home** and **In a hostel** together, or give no answer. Exactly one answer is needed, with nothing chosen before. It must arrive as `stay`: `home`, `hostel` or `relatives`.
5. The **phone number** never arrives.
6. The **scheme** never arrives. Students must see it, but not change it.
7. With a screen reader, only one of the two lines under **Family income in a year** is read with the field. The field must name both `id`s.

**Check status** is right as it is: with an empty field, the office answers in its own words.

`office.js` lists each value that arrives under **On the clerk's desk**.

**Example.** A right application puts six lines on the desk, in any order: `student: Rekha Hiremath`, `school: DWD-118`, `stay: hostel`, `income: 96000`, `scheme: Savitri 2027`, `phone: 9448012760`.
