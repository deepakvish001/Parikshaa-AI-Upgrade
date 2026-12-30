## Background

A small courier brings parcels to hostels and shops of one town. At every stop somebody scans the parcel with a hand scanner. In the lift, in the basement and on the highway the scanner has no network, so it keeps its scans and sends them an hour later, in any order, and sometimes twice.

## Your task

The server and the book of scans are there. Write the part that turns a heap of scans into one road: where the parcel is, how it got there, and which scans cannot be true. A student at the hostel gate reads your page and decides whether to go down.

## What it tests

- When a thing happened, and when you heard of it
- A table of states instead of a heap of conditions
- Deciding now, or deciding when somebody asks
- The same message twice, also at one moment and after a restart
