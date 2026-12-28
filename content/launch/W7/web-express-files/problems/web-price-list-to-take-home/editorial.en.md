## The idea

A download has **two names**. One is where the file lies on our disk (`hindi-2026.txt`), the other is what the buyer sees. The caller sends neither: they send an `id`, we look it up, and both names come from our own list. An address can then never point at a file we did not mean.

## Step by step

**1. Look the id up.** Not in the list means 404, and we never touch the disk.

**2. Send it as a download.** `Content-Disposition: attachment` tells the browser to save and not to show. A header can carry only plain letters, so Hindi goes into a second form, `filename*=UTF-8''`, with each byte percent-encoded. `res.download` writes the right form for both:

```js
res.download(list.file, list.name, { root: "lists" }, callback);
```

`root` is the fixed folder, `list.file` the file in it.

**3. Expect the file to be gone.** The list and the folder are two things, and one day they will not agree. The last argument is called when the sending ends, with an error if it failed. If nothing was sent yet (`res.headersSent` is false) there is still time for a clean 404. The error itself goes to our log: it holds the path, which helps us and is nobody else's business.

If the buyer closes the page half way, the callback gets an error too, but the headers are long gone. Trying to answer then would only throw a second error.

## Common mistakes

- **Building the header by hand.** `filename="${name}"` works for English. With Hindi, Node refuses the header: a 500, or a server that stops.
- **No callback.** Express then answers with an HTML page that shows the full path on the server.
- **`res.attachment(name)` before the file is found.** The header stays on the response, so the browser saves the 404 as a price list. `res.download` sets it only when the file is there.
- **Making the file's name from the id.** It fits today's files and breaks with the next one.

## The whole solution

[[code-tabs]]
