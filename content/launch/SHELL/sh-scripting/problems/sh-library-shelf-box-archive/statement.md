A library keeps one small record file per member on its shelves, and packs old records into compressed boxes. The program makes a temporary folder with `mktemp -d` and moves into it. A record is the file `shelves/SHELF/NAME.txt`; a box is the file `boxes/BOX.tar.gz`.

**Write the five functions.**

- `do_put SHELF NAME TEXT`: write the record, replacing an old one. Prints nothing.
- `do_pack SHELF BOX`: put all records of the shelf into the box and remove them from the shelf. An old box of that name is replaced. Print `pack BOX: K`, the number of records. If the shelf has none, print `pack BOX: nothing` and leave any old box alone.
- `do_open BOX`: bring the records of the box back to their shelves, but **a record that is on the shelf now is not touched**. The box stays. Print `open BOX: R`, the number brought back, or `open BOX: missing`.
- `do_list BOX`: print `list BOX:` and then `SHELF/NAME` for each record in the box, in order, separated by spaces, or `list BOX: missing`.
- `do_show SHELF`: print `NAME: TEXT` for each record of the shelf, in name order, or `show SHELF: empty`.
