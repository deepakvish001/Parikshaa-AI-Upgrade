#!/bin/bash
export LC_ALL=C
dir=$(mktemp -d)
trap 'rm -rf "$dir"' EXIT
read -r r
cat > "$dir/sheet"

turn() {
    awk -F, '
        {
            for (j = 1; j <= NF; j++) cell[NR, j] = $j
            if (NF > width) width = NF
        }
        END {
            for (j = 1; j <= width; j++) {
                line = ""
                for (i = 1; i <= NR; i++) {
                    v = cell[i, j]
                    if (!((i, j) in cell)) v = "-"
                    line = line (i > 1 ? "," : "") v
                }
                print line
            }
        }
    ' "$1"
}

turn "$dir/sheet"
