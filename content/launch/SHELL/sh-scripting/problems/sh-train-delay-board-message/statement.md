**Write the Bash function `train_status`** that prints the status message for a train's delay `d` in minutes. A negative `d` means the train came early.

It gets `d` as `$1` and prints one line:

- `EARLY` if `d` is below `0`
- `ON TIME` if `d` is `0`
- `SLIGHTLY LATE` if `d` is from `1` to `15`
- `LATE` if `d` is from `16` to `179`
- `REFUND` if `d` is `180` or more

The script around the function reads the input and calls it once for every train.
