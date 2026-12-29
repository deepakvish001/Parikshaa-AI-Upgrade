**Write `askNext(first, segments)`: after each segment that arrives, give the next byte a TCP receiver still wants and how many bytes wait behind a gap.** Segments arrive in any order; some come twice or overlap. Every byte has a number, counted up without a break. A **segment** `start length` brings the bytes `start`, `start + 1`, …, `start + length − 1`.

- The receiver already has every byte before the number `first`, and nothing else.
- It keeps every byte that arrives, also one that lies behind a gap. A byte that comes again changes nothing.
- After each segment it answers with the number of the **next byte it still wants**: the smallest number, from `first` on, of a byte it does not have.
- Some bytes with larger numbers than that may be there already. They **wait behind a gap**.

**Write `askNext(first, segments)`.** `segments` is an array of pairs `[start, length]` in the order of arrival. Return an array with one pair `[next, waiting]` for each segment: the number the receiver answers after that segment, and how many different bytes wait behind a gap at that moment.

This is a small version. In real TCP the numbers start again at 0 after 2^32 − 1, a receiver has limited room, and it may answer less often. Here none of this happens.

The program around your function reads the input and prints your pairs.
