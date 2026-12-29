**Write the function `find_codes`.** It reads a chat on standard input and prints every book code, one per line, in the order they appear.

A **book code** is exactly **two capital letters followed by three digits**, like `QA107`. It must stand as a whole word: the characters just before and after it are not letters, digits or `_`. So `XQA107`, `QA1075` and `qa107` are not codes, but `(QA107)` holds one.

A code written twice is printed twice. If there is no code, the program around your function prints `NONE`.
