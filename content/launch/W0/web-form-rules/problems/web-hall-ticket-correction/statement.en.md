**In `index.html`, lock three fields and one group of the hall ticket form.** Their labels and the `name` of each value stay.

1. **Roll number**: nobody can change it. Students still click into it to select and copy it, and the board must receive it.
2. **Exam session**: only `March 2027` is possible, and nobody can pick or type another. It stays on the page. The board must receive it one time, as `session`. You may use another element than the `<select>`.
3. **Exam centre**: only shown here. It is switched off, and the board must not receive it.
4. **Subjects**: the whole group is closed and nothing in it is sent. Close it in one place, so that a subject added next year is closed too.

Student's name and Date of birth stay open.

`style.css` gives a closed field its own look. `board.js` lists each sent value under **What the board received**.

**Example.** A student changes the name to `Pooja Kushwah` and sends the form. The board receives four lines, in any order:

- `roll: 0418273`
- `session: March 2027`
- `student: Pooja Kushwah`
- `born: 2009-08-14`
