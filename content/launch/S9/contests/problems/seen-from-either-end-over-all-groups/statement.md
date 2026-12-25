`n` kabaddi players stand in one line in the hostel yard, and player `i` has height `h[i]`. The warden may ask any group of them to stay; the others leave and the group keeps its order. There are `2^n` possible groups, counting the empty one.

One camera looks along the line from the left end and another from the right end. A camera sees a player of the group if **every player of the group who stands between that camera and him is strictly shorter** than him.

**Add up, over all groups, the number of players seen by at least one camera.** A player seen by both cameras is counted once. Print the sum modulo `998244353`.

Write the function `seenTotal(n, h)` (in Python and C: `seen_total`) that returns this number.
