**Write the body of the function `compare`** that reports every line number where two score books differ.

`$1` is the file of scorer A and `$2` the file of scorer B. Each line is one ball, such as `4`, `W` or `1 nb`. One scorer may have stopped early, or written nothing at all.

For every ball number where the lines differ, print `ball K: A=x B=y`, in increasing `K`, using `-` for a book with no line there. The whole line counts, so `1` and `1 nb` differ. Then print `mismatches M`.
