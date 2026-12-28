A bus stand's ticket counter asks the ticket office's server for seats all day. Every answer of the server begins with a **status code**, a number of three digits. The first digit tells the **class** of the answer:

- `1`: only information, the real answer comes later
- `2`: success
- `3`: go and look somewhere else, or one more step is needed
- `4`: the one who asked made a mistake
- `5`: the server failed

The counter's program is old and knows only some codes. HTTP has a rule for this: a client that gets a code it does **not** know must treat it like the code `x00` of the same class, where `x` is the first digit. This holds even if `x00` itself is not in the list of codes it knows. A code it knows is used as it is.

**Write `readLog(known, log)`.** `known` is the array of codes the program knows, all different. `log` is the array of codes that came during the day, in order. Return an array with two arrays in it:

1. for each code of `log`, in the same order, the code the program acts on;
2. five numbers: how many answers of the log are in class 1, 2, 3, 4 and 5. Every answer counts, known or not.

The program around your function reads the input and prints.
