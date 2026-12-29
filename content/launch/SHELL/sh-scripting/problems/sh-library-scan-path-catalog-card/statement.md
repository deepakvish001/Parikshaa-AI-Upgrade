**Write the function `card`** that builds a catalogue card from a scan's path.

It gets the path as `$1`, such as `history/old.pages/indus_valley.v2.pdf`, and the author as `$2`. It prints one line `folder|title|type|author|length`.

- `folder`: the first folder of the path, or `-` if the path has no `/`.
- `title`: the file name (the part after the last `/`) without its last extension, with every `_` changed to a space.
- `type`: the text after the last dot of the file name, or `none` if the file name has no dot.
- `author`: `$2`, or `Unknown` if it is empty.
- `length`: the number of characters in `title`.

The loop that reads the input and calls `card` is written for you.
