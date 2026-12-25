#!/bin/bash
export LC_ALL=C

card() {
    tr ':' ' ' | awk -v OFS='|' '{ print $1, NF - 1, $NF }'
}

card
