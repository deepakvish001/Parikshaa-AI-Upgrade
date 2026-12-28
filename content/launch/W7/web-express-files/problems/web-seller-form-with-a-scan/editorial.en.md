## The idea

One request asks for three things: two files and a listing. The seller must never end up with a part of them. So the work has two halves. **First look at everything, while nothing is written.** Then write, and if any step fails, take back all that this request has written.

## Step by step

**1. Read the form.** A browser's `Response` can take a multipart body apart, and Node has the same class. Give it the bytes and the caller's `Content-Type`, which holds the line that parts the fields:

```js
await new Response(req.body, { headers: { "Content-Type": type } }).formData();
```

It throws when the body is no form. That is the caller's mistake, so a 400.

**2. A field is one of four things.** `form.get` gives `null`, a text, or a `File`. The fourth is a `File` with an empty name and 0 bytes: so a browser says "nothing chosen". Miss this case and every seller without a back scan gets an error.

**3. Refuse early.** Size, then kind, for **both** files, before the first save. A refusal here needs no clearing up at all.

**4. The name is ours.** `File.name` was written by a stranger. It may be `../kinds.js`, or the same `front.gif` that ten phones use. We keep it as a label to show, and `randomUUID()` makes the name on the disk.

**5. Take back.** The names are known before the first save. If a save or `add` fails, all of them are removed, also the one whose save failed, since a full disk leaves half a file. `remove` does not mind a name that is not there.

**6. Wait for all.** `Promise.all` throws at the first failure while the other save goes on. We clear up, answer, and then the late file lands in the folder. `Promise.allSettled` waits until every save has ended.

## Common mistakes

- **Saving the cover and then looking at the back.** It is the natural order to write it in, and it leaves a file after every bad back.
- **Clearing up only around the saves.** The store comes last and can refuse too.
- **Sending the error's own words** in the 500. They tell a stranger about your disk; log them instead.

At work a package such as `busboy` or `multer` reads big forms piece by piece, since here the whole form lies in memory. A program can also be stopped half way, and then no `catch` runs. So people save under a temporary name or keep a job that removes old files which belong to no listing.

## The whole solution

[[code-tabs]]
