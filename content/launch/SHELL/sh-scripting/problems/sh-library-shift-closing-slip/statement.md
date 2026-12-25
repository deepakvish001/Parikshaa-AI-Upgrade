A library desk works in shifts. Each shift has its own shelf and a list of actions. A shift must stop at the first serious problem, and **however it ends** it must leave a closing slip.

The function `apply` is given: `apply take CODE` or `apply give CODE` changes the shelf. It fails with status `3` if no copy is left to take, and with status `4` if the code is unknown.

**Write the function `run_shift`.** Do the actions of the array `ops` in order:

- `take CODE` and `give CODE`: call `apply`. If it fails, the shift ends at once with that status.
- `try CODE`: try `apply take CODE`. If it fails, count it as missed and go on.
- `close K`: the shift ends at once with status `K`.

When the shift ends, print `shift S: done=D missed=M last=C`. `S` is `$shift_no`, `D` counts the actions `take`, `give` and `try` that worked, `M` the failed `try`, and `C` is the code of the last action counted in `D`, or `none`.

The program around the function runs each shift in a subshell and then prints `exit=` and its status.
