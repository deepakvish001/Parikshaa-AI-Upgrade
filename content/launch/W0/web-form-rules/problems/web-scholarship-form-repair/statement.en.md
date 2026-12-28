The Savitri Scholarship page has two forms: **Check status** and the long application. Mrs Nadaf, the clerk, wrote down what is wrong there.

**Repair `index.html`.** Keep every label, hint, `id`, value and button text.

1. Nothing happens on **Send application**.
2. In my test the browser let an empty application through. It should hold it back and go to the first empty field.
3. **School code** refuses `DWD-118`. A right code is: 3 capital letters, a hyphen, 3 digits, nothing more.
4. A student can choose **At home** and **In a hostel** together, or give no answer. I need exactly one answer. Nothing is chosen before. It must reach me as `stay`: `home`, `hostel` or `relatives`.
5. The **phone number** never reaches me.
6. The **scheme** never reaches me. Students must see it, but not change it.
7. With a screen reader, only one of the two lines under **Family income in a year** is read with the field. The field must name both `id`s.

**Check status** is right as it is: with an empty field, the office answers in its own words.

`office.js` lists each value that arrives under **On the clerk's desk**.

**Example.** A right application puts six lines on the desk, in any order: `student: Rekha Hiremath`, `school: DWD-118`, `stay: hostel`, `income: 96000`, `scheme: Savitri 2027`, `phone: 9448012760`.
