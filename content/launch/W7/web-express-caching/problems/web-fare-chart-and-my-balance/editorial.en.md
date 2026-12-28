## The idea

A copy of an answer can wait in two kinds of places: in one person's browser, and in a **shared cache** that stands between many people and the server. `Cache-Control` tells both what they may do. So ask two questions of each answer: whom does it belong to, and how old may it be when someone reads it?

## Step by step

**1. The fare chart** is the same for all and changes rarely: `public, max-age=3600`. For an hour a phone does not even ask.

**2. The balance** belongs to one person. `private` keeps it out of shared caches; that passenger's own browser may use it for a minute.

**3. The live place** is wrong a moment later: `no-store`, no copy at all.

**4. The files.** A build tool puts a hash of the contents into the name. New contents get a new name, so the old name can be kept for a year. `index.html` keeps its name and points to the new files, so it must be asked about each time. `express.static` lets us choose for each file:

```js
setHeaders(res, path) {
  res.set("Cache-Control", HASHED.test(basename(path)) ? "public, max-age=31536000, immutable" : "no-cache");
}
```

`basename` matters: a folder above the project could have such a name too.

**5. The errors.** One `notFound` function sends every 404 with `no-store`. It also stands last, for addresses that no route knows.

## Common mistakes

- **Reading `no-cache` as "do not keep".** It means "keep, but ask me before each use". "Do not keep" is `no-store`.
- **Setting the header in the first line of the route.** The 404 carries it as well, and a pass bought a moment later still looks missing for a minute.
- **A year for everything but the page.** `notice.txt` has no hash. Once a phone has it for a year, the server cannot call it back.
- **`public` on a personal answer.** It works in every test on one laptop, and shows a stranger's balance behind a shared cache.

At work a CDN is such a shared cache, and it reads the same header.

## The whole solution

[[code-tabs]]
