A class teacher types attendance in a text file. She also leaves notes for herself and empty gaps.

**Write the function `real_lines`.** It reads the file on standard input and prints only the real lines, in the same order and unchanged.

A line is **not** real if:

- it is empty, or holds only spaces and tabs, or
- its first character that is not a space or tab is `#` (a note).

A `#` later in a line, as in `Roll #7 present`, does not make it a note. If no line is real, the program around your function prints `EMPTY` for you.
