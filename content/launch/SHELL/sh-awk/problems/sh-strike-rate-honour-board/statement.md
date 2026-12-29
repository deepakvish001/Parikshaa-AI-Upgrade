**Write the body of the function `board`** that lists the strike rate of every batter who faced **at least 10 balls**.

Each input line is `name runs balls`. The strike rate is `runs * 100 / balls`.

For each listed batter, in input order, print the name left aligned in 12 columns, then `|`, then the strike rate in 7 columns with 2 decimals. Then print `listed C`, the number of listed batters, and `best NAME`, the listed batter with the highest strike rate. If two are equal, the earlier one wins. If nobody is listed, print `best none`.
