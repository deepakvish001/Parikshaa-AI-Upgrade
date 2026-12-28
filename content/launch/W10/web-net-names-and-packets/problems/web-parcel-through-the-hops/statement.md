A parcel goes from one district sorting office to the next, and every office only knows whom to hand it to. The internet carries **packets** the same way. The offices are called **routers**, and each has a table.

A table line reads `block target`. A block `a.b.c.d/p` covers every address whose first `p` bits (of 32) are the same as in `a.b.c.d`. So `/32` covers one address and `/0` covers all. The target is the number of the next router, or `here`: this router hands the packet over itself.

Every packet has a destination address and a **hop limit**. A router that holds a packet does this, in this order:

1. It looks for the lines whose block covers the destination. If there is none, the packet ends here: `no route`.
2. It takes the covering line with the **largest** `p`, wherever that line stands in the table.
3. If the target is `here`, the packet ends here: `delivered`. The hop limit does not matter any more.
4. Otherwise it takes 1 off the hop limit. If that makes it `0`, the packet is dropped and ends here: `hop limit`. If not, the packet goes to the target router, which starts again at step 1.

Tables can be wrong and send a packet round in a circle.

**Write `carry(tables, start, address, limit)`.** `tables[r]` is the array of lines of router `r` (routers count from 1), each line an object `{ block, length, next }`: `block` is the address as a whole number from 0 to 2^32 − 1, `length` is `p`, `next` is a router number or the text `"here"`. `address` is a whole number too. Return `[router, result]`: the router where the packet ended and one of the three texts.

The program around your function reads the input, turns addresses into numbers and prints.
