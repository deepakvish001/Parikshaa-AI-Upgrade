#!/bin/bash
export LC_ALL=C

rank_batters() {
    sort -n
}

read -r n
echo "Scorecard"
head -n "$n" | rank_batters
echo "$n batters"
