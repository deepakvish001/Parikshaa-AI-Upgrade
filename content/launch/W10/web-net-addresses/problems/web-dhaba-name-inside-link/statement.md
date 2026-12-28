A food guide for highways gives every dhaba a link with its name inside. But names like `Tea & Toast` or `₹50 Thali` hold spaces and signs that a link cannot carry as they are, or that mean something else there. So the name is **percent-encoded** first.

The rules for one name:

- The letters `A-Z` and `a-z`, the digits `0-9` and the four signs `-` `.` `_` `~` stay as they are.
- Every other character is encoded. That includes the space, `%`, `&`, `/`, `!`, `'`, `(`, `)`, `*`, the double quote, `é`, `₹`, letters of Indian scripts and emoji.
- To encode a character, take its bytes in UTF-8. For each byte, in order, write `%` and the byte as **two** hexadecimal digits, with capital letters `A` to `F`.

UTF-8 is the usual way to store text as bytes. A character needs 1 to 4 bytes, and each byte is a number from 0 to 255. For example, the space is the one byte 32, so it becomes `%20`. The sign `₹` is the three bytes 226, 130, 185, so it becomes `%E2%82%B9`. In Node, `Buffer.from(text, "utf8")` gives you the bytes of a text.

The name is always plain text, never encoded before. So `%41` in a name is just three characters, and its `%` is encoded too: `%2541`.

**Write `encodePart(text)`.** It returns the encoded name.

The program around your function reads the names, takes off the double quotes around them, and prints your answers.
