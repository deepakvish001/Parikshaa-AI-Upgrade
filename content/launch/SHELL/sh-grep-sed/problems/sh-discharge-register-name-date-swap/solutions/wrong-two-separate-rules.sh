#!/bin/bash
export LC_ALL=C

rewrite_register() {
    sed -E -e 's/^([A-Za-z]+), ([A-Za-z]+)/\2 \1/' -e 's/([0-9]{2})-([0-9]{2})-([0-9]{4})/\3-\2-\1/g'
}

rewrite_register
