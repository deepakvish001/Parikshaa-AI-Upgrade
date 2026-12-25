A station desk keeps a waiting list for every train. Each command line is split at the commas and passed to your function as arguments: `handle command train name name ...`. Names may hold spaces.

**Write the Bash function `handle` and the function `report`** (with any arrays they need).

- `book`: add each name to the end of the train's list, in the given order. A name already on that train's list is skipped. Then print `train size`.
- `cancel`: remove each name from that train's list; a name not on it is skipped. Then print `train size`.
- `show` (no names): print the names of the train in list order, joined by commas, or `EMPTY`.

A cancelled name that is booked again goes to the end. A name can be on several trains.

After all commands the script calls `report`. It prints `train size` for every train that appeared in a `book` command, in the order of its first `book`, even if its list is now empty.
