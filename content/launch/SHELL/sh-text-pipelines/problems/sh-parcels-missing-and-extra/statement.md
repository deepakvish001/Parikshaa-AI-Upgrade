A post office has two lists for the day: the parcel numbers **booked** to go out, and the parcel numbers the delivery staff **scanned** as delivered. Both lists are in no order, and the scanner often reads one parcel twice. A number counts once however often it appears.

**Write the function `check_parcels`.** `check_parcels booked_file scanned_file` gets the names of two files with one number on each line, and prints:

1. `MISSING x` for every booked number that was never scanned;
2. then `EXTRA x` for every scanned number that was never booked;
3. then one line `OK k`, where `k` is how many different numbers are in both lists.

Inside the first group and inside the second, print the numbers from the smallest to the largest. The script around the function makes the two files for you.
