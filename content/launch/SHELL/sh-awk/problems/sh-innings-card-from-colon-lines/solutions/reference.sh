#!/bin/bash
export LC_ALL=C

card() {
    awk -F: -v OFS='|' '{ print $1, NF - 1, $NF }'
}

card
