**Complete the function `used_stops`** that prints every different `route,stop` pair **once**.

It reads ticket lines from standard input: ticket number, route number and boarding stop, like `T17,42,market`.

Order the pairs by route number from small to large, and pairs of the same route by stop name, alphabetically. The same stop name can be on many routes: `7,market` and `42,market` are different pairs. Route `7` comes before route `42`.

The script around the function is written for you. It reads the number of tickets, calls your function, keeps what it prints, shows it, and then prints the number of pairs.
