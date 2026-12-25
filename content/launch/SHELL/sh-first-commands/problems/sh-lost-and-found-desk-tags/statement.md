The school keeps lost things at one desk. For each thing, the guard types one line: the class of the finder, the section, and then a description of any number of words.

**Write the body of the function `tag`.** Each call must **read one line** from the input and print its tag:

`description -> class-section`

For the line `7 B blue water bottle` the tag is `blue water bottle -> 7-B`. The description must stay **exactly as typed**: keep every space between its words and every backslash.

The part of the script that reads the number of lines and calls `tag` that many times is written for you.
