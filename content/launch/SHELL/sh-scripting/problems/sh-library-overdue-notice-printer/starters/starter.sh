#!/bin/bash
export LC_ALL=C

notice() {
    : # TODO: set fine and print the notice ($1 number, $2 reader, $3 book, $4 days, $5 note)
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
