The pharmacy prints the slips that doctors type. They are messy, so they are cleaned before printing.

**Write the function `tidy_slip`.** It reads a slip from standard input and prints it after these rules:

1. A line whose first character other than a space is `#` is a private comment. Drop it.
2. Remove the spaces at both ends of a line, and turn every run of spaces inside it into one space.
3. Drop every line that has nothing left.
4. Where `OD` stands as a whole word, write `once a day`. Where `BD` stands as a whole word, write `twice a day`. A **whole word** has no letter, digit or `_` touching it on either side. Capital letters only.

The lines that stay keep their order. A `#` later in a line is ordinary text.
