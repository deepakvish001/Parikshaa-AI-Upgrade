A saree shop in a small town prints links on its posters. The painter wants every link cut into its parts, so that he can use a different colour for each.

A link has this form. The parts in square brackets may be missing:

`scheme://host[path][?query][#fragment]`

- The **scheme** is the text before `://`.
- The **host** comes right after `://`. It ends before the first `/`, `?` or `#`, or at the end of the link.
- The **path** comes after the host and begins with `/`. It ends before the query or the fragment, or at the end of the link.
- The **fragment** is everything after the first `#` of the link.
- The **query** is everything after the first `?` that stands before the fragment. It ends before the `#`, or at the end of the link.

The marks `://`, `?` and `#` belong to no part. The `/` at the start of the path belongs to the path. Inside a query or a fragment, `/`, `?` and `:` are ordinary letters.

**Write `fiveParts(address)`.** It returns an array of five texts: scheme, host, path, query, fragment. A part that is missing or empty is the text `-`.

Only cut the link, change nothing in it. A ready tool such as `new URL(...)` writes `/` for a missing path; here a missing path is `-`. Real links can also have a user name or a port number; ours have neither. The program around your function reads the links and prints the parts.
