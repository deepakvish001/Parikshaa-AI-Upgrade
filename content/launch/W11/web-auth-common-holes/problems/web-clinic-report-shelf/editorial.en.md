## The idea

A file name from outside is not only a name, it is a **way**: `..` goes one folder up. `path.join("/…/reports/p1", "../p2/blood.txt")` gives `/…/reports/p2/blood.txt`, and the server reads Ravi's report to Asha. With a few more dots it reads any file that the server itself may read, its settings too. This hole is called **path traversal**.

## Step by step

**1. Walk the way first, then look where you are.** Do not judge the name. `path.resolve` works out every `..` and gives the place where the name really leads:

```js
const file = path.resolve(folder, name);
return file.startsWith(folder + path.sep) ? file : null;
```

An absolute name such as `/etc/hostname` replaces the folder completely in `resolve`, and the comparison refuses it.

**2. The separator matters.** `/…/reports/p12/blood.txt` starts with `/…/reports/p1`. Only with the `/` at the end is it the folder and not a neighbour whose name begins alike. The folder itself is refused in the same way.

**3. One answer for every "no".** A folder gives the error `EISDIR`, and a name with a zero character makes `readFile` throw. For the caller all this is "No such report". A 403 for some names would tell strangers which files exist, and a 500 would call a caller's mistake our own.

**4. Files from patients are guests.** An `.html` that a patient sent would open as a page of **our** site, with its scripts and the reader's login. `attachment` tells the browser to save it. `nosniff` tells it to believe our `Content-Type` and not to guess another from the content.

```js
res.set("X-Content-Type-Options", "nosniff");
res.attachment(path.basename(file)).send(content);
```

`res.attachment` also writes Hindi file names into the header correctly.

## Common mistakes

- **Taking `../` out of the name.** From `....//` a new `../` is left over. Cleaning is a game you lose; comparing the result is not.
- **Refusing every `..`.** Then `x-ray..final.txt` is lost.
- **Decoding once more.** Express has decoded the query already. Whoever decodes after the check has checked another name, and `100%.txt` ends in an error.

## At work

`res.sendFile(name, { root: folder })` makes the same comparison and can send large files piece by piece. If links between folders (symlinks) can lie on the shelf, compare the result of `realpath`. Best of all is a list in the database: the caller sends the report's id, and we alone know its path.

## The whole solution

[[code-tabs]]
