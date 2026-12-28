People stand in line to give for the school's new roof. The volunteer types, looks at the notes in her hand and types on. The book is right already, but she has to take the mouse before every name. **Change `entry-form.jsx`** so that the focus goes where she writes next. The other files are fixed. Keep the labels, the texts and the buttons.

- **After a good entry** both fields are empty, as now, and the focus is in **Name**. This holds for a click on **Add** and for Enter in either field.
- **After a wrong amount** the message stands there, as now. The focus is in **Amount in rupees** and all its text is selected, so the next digit replaces it. This happens every time, also when the amount is wrong twice in a row. An empty amount is wrong too.
- **Correct the last entry** takes the newest gift out of the book and puts it back into both fields, as now. The focus is then in **Amount in rupees**.

**Find a name** above the form only searches the book. The focus never goes there by itself.

**Example.** Write `Kamla Devi` and `250`, and press **Add**. The book begins with `Kamla Devi ₹250`, both fields are empty, and you can type the next name at once.
