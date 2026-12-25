A depot writes one line for every finished trip: the stops the bus passed, joined by `-`, like `depot-market-school`. Trips are written as they finish, so the newest trip is the last line. Trips have different numbers of stops.

**Complete the function `last_stops`.** It reads the trip lines from standard input and prints the **last stop of every trip**, the **newest trip first**. A trip with only one stop has that stop as its last one. A stop that ends many trips is printed every time.

The script around the function is written for you. It reads the number of trips, prints `Newest first`, calls your function and prints `End of log`.
