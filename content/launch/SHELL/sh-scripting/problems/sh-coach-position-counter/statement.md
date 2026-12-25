Before a train leaves, a porter reads out its coach codes and wants to know how many coaches of each kind there are.

**Write the Bash function `count_rake`.** Its arguments are the coach codes of one train. It prints one line `AC=a SLEEPER=s GENERAL=g OTHER=o`.

- **AC**: the letter `A`, `B` or `H` followed by one or two digits, like `B2` or `A10`
- **SLEEPER**: the letter `S` followed by one or two digits
- **GENERAL**: exactly `GEN` or `UR`
- **OTHER**: every other code, like `SLR`, `PC`, `B` or `S1X`

Codes hold only capital letters and digits. The script around the function calls it once for every train.
