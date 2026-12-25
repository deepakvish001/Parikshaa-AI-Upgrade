#!/bin/bash
train_status() {
# TODO: print the message for the delay in $1
:
}

read -r n
for ((i = 0; i < n; i++)); do
    read -r d
    train_status "$d"
done
