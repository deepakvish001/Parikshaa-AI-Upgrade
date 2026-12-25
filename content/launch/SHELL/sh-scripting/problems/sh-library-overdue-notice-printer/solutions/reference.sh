#!/bin/bash
export LC_ALL=C

notice() {
    local late=$(($4 - grace))
    if ((late < 0)); then late=0; fi
    fine=$((late * rate))
    if ((fine > cap)); then fine=$cap; fi
    cat <<EOF
== NOTICE $1 ==
Dear $2,
"$3" is $4 day(s) late.
Fine: Rs $fine
EOF
    if ((fine > 0)); then
        cat <<'EOF'
Pay at the $DESK counter.
EOF
    fi
    cat <<EOF
Note: ${5:--}
== END ==
EOF
}

read -r n grace rate cap
total=0
payers=0
for ((k = 1; k <= n; k++)); do
    IFS= read -r row
    reader=${row%%|*}
    row=${row#*|}
    book=${row%%|*}
    row=${row#*|}
    days=${row%%|*}
    note=${row#*|}
    fine=0
    notice "$k" "$reader" "$book" "$days" "$note"
    total=$((total + fine))
    if ((fine > 0)); then payers=$((payers + 1)); fi
done
echo "Total: Rs $total from $payers readers"
