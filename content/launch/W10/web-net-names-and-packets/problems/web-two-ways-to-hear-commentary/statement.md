A cricket match is sent to a phone as small pieces, numbered `1`, `2`, `3` and so on, each with one word. On the way pieces can be late, come twice, or get lost. Two apps on the phone listen to the same match:

- The **radio app** uses **UDP**. UDP hands over every piece **as it arrives**: it does not wait, does not sort and does not look for copies. A little noise is better than silence.
- The **text app** uses **TCP**. TCP hands over every piece **once** and **in order**: `1`, then `2`, then `3`. It never goes past a gap. A piece that comes too early is held back until all pieces before it have come. A copy of a piece that is held or was handed over already is thrown away.

**Write the class `Listener`.** `new Listener()` starts before piece `1`. The program calls both methods for every arrival, in the order of arrival; `number` is a number and `word` a string:

- `udp(number, word)` returns an array of the words the radio app gets **at this arrival**.
- `tcp(number, word)` returns an array of the words the text app gets **at this arrival**, in order. It can be empty, and it can hold many words when a gap is filled.

A copy always has the same word as the first one, but different pieces may have the same word.

We simplify: real TCP numbers every **byte**, not every piece, and what is lost is sent again. Here we only see what arrives.

The program around the class reads the input and prints the words.
