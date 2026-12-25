A godown has `n` shelves. In the evening parcel `i` is on shelf `i`. A night shift moves all parcels at once: the parcel on shelf `u` goes to shelf `p[u]`. The numbers `p[1..n]` are all different.

In the morning a worker must bring every parcel `i` back to shelf `i`. In one swap he exchanges the parcels of any two shelves.

The manager asks `q` separate questions. In question `j` the shift was repeated `k[j]` times, starting from the evening arrangement. **For each question, find the smallest number of swaps the worker needs.**

Write the function `swapsNeeded(n, p, ks)` (in Python and C: `swaps_needed`) that returns the answers in the order of the questions.
