A school magazine lives on the web. Inside its pages the links are short, like `../cover`. A browser must turn such a link into a full address, using the address of the page it stands on.

**Cutting.** Both a page address and a link are cut in the same way. The **fragment** starts at the first `#`. The **query** starts at the first `?` before that. What is left in front is the **path**, and in a full address also the scheme (`http` or `https`), `://` and the host. A query keeps its `?` and a fragment its `#`, even when nothing follows the sign.

**Joining.** Take the first case that fits:

1. The link starts with `http://` or `https://`: it is a full address itself.
2. The link starts with `//`: it is a full address without the scheme. Put the page's scheme and `:` in front.
3. The link's path starts with `/`: scheme and host come from the page, the path from the link.
4. The link's path is empty: scheme, host and path come from the page. If the link has no query, the page's query is used too.
5. Any other path: scheme and host come from the page. The new path is the page's path up to and including its last `/`, followed by the link's path.

Except in case 4, the query is the link's own, or none. The fragment is always the link's own, or none.

**Tidying.** In cases 1, 2, 3 and 5 the path is then tidied. Behind its first `/`, a path is a row of pieces with `/` between them; a piece may be empty. Go from left to right:

- A piece `.` is taken out.
- A piece `..` is taken out together with the nearest piece before it that is still there. If there is none, only the `..` goes.
- If the very last piece was `.` or `..`, the new path ends with `/`.

All other pieces stay, also empty ones and names like `c..`. A path always keeps its first `/`. Query and fragment are never tidied.

**Write `resolveLink(page, link)`**, which returns the full address as text. The program around it reads the input and prints.
