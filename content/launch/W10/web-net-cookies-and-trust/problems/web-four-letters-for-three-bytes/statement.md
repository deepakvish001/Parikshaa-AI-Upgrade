A school bell can show a short notice, but its old cable carries only 64 plain letters and the sign `=`. A notice may hold spaces, `₹` or Hindi letters. So its bytes are written in another form first. This form is called **Base64**.

A byte is a number from 0 to 255, so it is 8 bits. To write bytes as Base64:

- Take the bytes in groups of 3. Put their bits side by side, the highest bit of each byte first: 24 bits.
- Cut the 24 bits into 4 pieces of 6 bits. Each piece is a number from 0 to 63 and becomes one letter:

| number | letter |
|---|---|
| 0 to 25 | `A` to `Z` |
| 26 to 51 | `a` to `z` |
| 52 to 61 | `0` to `9` |
| 62 | `+` |
| 63 | `/` |

- The last group may be short. With **2 bytes**, add two `0` bits at the end: 18 bits make 3 letters, then write one `=`. With **1 byte**, add four `0` bits: 12 bits make 2 letters, then write `==`.

So a code always has a length that divides by 4, and no bytes make an empty code.

**Write two functions.** `toCode(bytes)` gets an array of numbers from 0 to 255 and returns the code as a string. `fromCode(code)` gets a right code and returns the array of its bytes.

The program around them turns texts into UTF-8 bytes and back, so you work only with numbers. It takes away `Buffer`, `btoa` and `atob`: build the code by hand.
