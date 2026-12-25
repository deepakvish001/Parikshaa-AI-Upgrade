#!/bin/bash
export LC_ALL=C

rewrite_register() {
    sed -E 's/^([A-Za-z]+), ([A-Za-z]+) \| ([0-9]{2})-([0-9]{2})-([0-9]{4}) \|/\2 \1 | \5-\4-\3 |/'
}

rewrite_register
