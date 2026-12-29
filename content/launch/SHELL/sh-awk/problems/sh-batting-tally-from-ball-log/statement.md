**Write the body of the function `tally`** that turns a ball log into a batting scorecard.

Every line of the log is one ball: `batter,bowler,result`. The result is the runs off the bat (`0` to `6`), or `W` when the batter gets out on that ball. A `W` ball counts as a ball faced and gives no run. A batter who is out does not bat again.

Print one row for each batter, in the order in which they **first faced a ball**, with `printf "%-14s %3d %3d %6.2f %s\n"`: name, runs, balls, strike rate (`runs * 100 / balls`) and `out` or `notout`.

Then print `top NAME RUNS` for the highest scorer. If scores are equal, the batter who appears first wins.
