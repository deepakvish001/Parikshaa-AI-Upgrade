A panchayat office has saved many web links over the years. Different people typed them, so one address often stands in the list in several spellings. The clerk wants to see which entries are really the same address.

An address here is `http://` or `https://`, then a host, then maybe a `:` with a port, then maybe a path that starts with `/`, then maybe a query that starts with `?`, then maybe a fragment that starts with `#`. The fragment starts at the first `#`, the query at the first `?` before that. The scheme (`http`, `https`) and the host may have capital letters.

Do these steps with each address, **in this order**:

1. Write the scheme and the host in small letters.
2. Drop the `:` and the port if the port is the scheme's own (`80` for `http`, `443` for `https`), or if no number follows the `:`.
3. Drop the fragment with its `#`. A browser never sends it to the server.
4. In the path and in the query look at each `%XX`, a `%` with two hex digits, which is the character with that code. If it is one of `A-Z`, `a-z`, `0-9`, `-`, `.`, `_`, `~`, write the character itself. If not, keep the `%XX` and write its hex digits in capitals. Do this once; do not read the result again.
5. If the path is empty, make it `/`.
6. Tidy the path. Behind its first `/` it is a row of pieces with `/` between them. From left to right, take out every piece `.`, and take out every piece `..` together with the nearest piece before it that is still there, if there is one. If the very last piece was `.` or `..`, the path ends with `/`. Everything else stays, also empty pieces.

Two entries are the **same address** if they are now exactly the same text. Nothing more is changed: capital and small letters in the path and the query differ, the order inside a query matters, `%2F` is not `/`, and a `?` with nothing behind it is not the same as no `?`.

**Write `samePages(addresses)`.** It returns an array with one number for each entry: the place, counted from 1, of the **first** entry with the same address. For an entry that is new this is its own place.

The program around your function reads the lists, prints these numbers and counts the different addresses. If you use Node's `URL`: it does not do step 4 for you.
