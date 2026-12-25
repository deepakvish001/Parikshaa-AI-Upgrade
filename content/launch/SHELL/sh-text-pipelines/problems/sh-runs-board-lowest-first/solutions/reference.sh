#!/bin/bash
export LC_ALL=C

rank_batters() {
    sort -t, -k2,2n -k1,1
}

read -r n
echo "Scorecard"
head -n "$n" | rank_batters
echo "$n batters"
