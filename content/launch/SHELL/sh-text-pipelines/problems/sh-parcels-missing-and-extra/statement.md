**Write the function `check_parcels`** that compares booked parcel numbers with scanned ones.

`check_parcels booked_file scanned_file` gets the names of two files with one number on each line. Both are in no order, and a number may repeat; it counts once however often it appears.

Print:

1. `MISSING x` for every booked number that was never scanned;
2. then `EXTRA x` for every scanned number that was never booked;
3. then one line `OK k`, where `k` is how many different numbers are in both lists.

Inside the first group and inside the second, print the numbers from the smallest to the largest. The script around the function makes the two files for you.
