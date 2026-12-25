A hospital keeps one line for every discharged patient. The old system wrote the surname first and the day first, and the new system wants the opposite.

A line has the **register shape** when it **starts** with `Surname, Firstname | DD-MM-YYYY |`. Both names are letters only, there is one space after the comma and around each `|`, and `DD`, `MM`, `YYYY` are exactly 2, 2 and 4 digits. Anything may follow the second `|`.

**Write the function `rewrite_register`.** It reads the register from standard input and prints every line in the same order. A line of the register shape starts instead with `Firstname Surname | YYYY-MM-DD |`, and the rest of it stays exactly as it was, even if it holds commas or more dates. Every other line is printed unchanged.
