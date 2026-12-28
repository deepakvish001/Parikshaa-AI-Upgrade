On the evening of the board results a page opens slowly. It is made of many files: the page itself, styles, scripts, pictures. A browser learns of some files only after others are there, and it sends only a few requests at a time to one host. Your program works out when each file comes.

**Write `loadPage(setup, files)`.** `files` is an array of `{ host, ms, priority, needs }`; file 1 is `files[0]`. `needs` holds the numbers of the files that must have ended before the browser **finds** this one; they are smaller than its own number. A file without needs is found at time 0.

A file travels on a **connection** to its host. A connection carries one file at a time. When its file ends it is **idle**, stays open and can be used again. At most **6** connections to one host are open, a common habit of browsers with HTTP/1.1; other hosts do not count.

Time runs in milliseconds. At each time do this, in this order:

1. All files that end now end, and their connections become idle.
2. All files whose needs have now all ended are found. They wait at their host.
3. At each host, while a file waits and a connection is idle or fewer than 6 are open: take the waiting file with the **smallest priority number**, on a tie the smallest file number. It starts now.
   - If a connection is idle, use it: the file ends `ms` later.
   - Otherwise open a new one: the file ends `setup + ms` later.

A started file is never stopped or moved to another connection. Real browsers have finer rules; these are ours.

Return `{ spans, opened }`: `spans[i]` is `[start, end]` of file `i + 1`, and `opened` is how many connections were opened in all.
