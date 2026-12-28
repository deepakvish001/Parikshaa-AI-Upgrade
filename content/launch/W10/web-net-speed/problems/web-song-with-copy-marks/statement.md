A cousin sends the words of a wedding song. The chorus comes again and again, so she writes it once. Later she only puts a **copy mark** `(back,length)`.

A packed song is read from left to right, and the text grows at its end:

- A small letter or `_` (it stands for a space) is added to the text as it is.
- A mark `(back,length)` adds `length` characters, **one after the other**. Each time, look at the text as it is at that moment, count `back` characters from its end (`1` is the last one), and add that character again.

`length` may be larger than `back`. If `back` is larger than the number of characters in the text when the mark begins, the song is **broken**, and nothing of it counts.

She also wants to know how much was saved. In the packed song a letter or `_` costs 1, and a mark costs 3, whatever its numbers are. **Saved** is the number of characters in the whole text minus the cost of the packed song. It can be below 0.

**Write `unpack(pieces)`.** `pieces` is an array in the order of the song. Each piece is a text of letters and `_`, or an array `[back, length]` of two numbers. Return `[text, saved]`, or `null` when the song is broken.

Web pages are often sent this way: `gzip` uses such copies too. It also writes frequent letters with fewer bits, which we leave out. The program around your function reads the songs and prints.
