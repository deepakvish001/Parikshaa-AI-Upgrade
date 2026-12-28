Every floor of a hostel has its own block of network addresses. The warden's sheet shows a block as `10.4.6.77/26`, and he wants to know which addresses that is.

An IPv4 address is four numbers from 0 to 255, joined by dots. Each of them is 8 bits, so written one after another they are **32 bits**, the first number on the left.

The block `a.b.c.d/p` holds every address whose **first `p` bits** (from the left) are the same as those of `a.b.c.d`. The other `32 - p` bits can be anything. The written address can be any address of the block, not only the first. With `p = 32` the block is that one address, and with `p = 0` it is all addresses there are.

**Write `floorBlock(block, addresses)`.** `block` is a text such as `10.4.6.77/26` and `addresses` is an array of address texts. Return an object with four fields:

- `first`: the block's smallest address, as text with dots,
- `last`: its largest address, as text with dots,
- `size`: how many addresses the block holds, a number,
- `inside`: an array with `true` or `false` for each of `addresses`, in order: is it in the block?

Smaller and larger mean the 32 bits read as one number. Every address of the block counts, also the first and the last. (Real networks often keep these two for special use, but they still belong to the block.)

The program around your function reads the input and prints.
