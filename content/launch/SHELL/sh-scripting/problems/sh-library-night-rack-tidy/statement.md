Students have filled the library computer with files in folders named `rack1` to `rack9`. The program makes a temporary folder, puts the files from the input in it, and calls `tidy` from inside that folder.

**Write the function `tidy`.** It must do this, in this order:

1. Delete every empty file, and every file whose name ends in `.tmp` in any letter case.
2. The clean form of a name is the name in lower case with every space changed to `_`. A file whose name is already clean keeps it. Take every other file in the plain byte order of its old path, and give it its clean name in the same folder. If that name is taken, add `_2`, `_3`, ... (the first free one) before the last dot, or at the end if there is no dot.
3. Delete every folder that no longer holds any file.
4. Print `folders K`, the number of folders left, then a line `path|text` for every file, in the plain byte order of the new paths.
