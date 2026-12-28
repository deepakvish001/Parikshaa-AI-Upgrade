## The idea

This kind of pass is called a **JWT**, a JSON Web Token. It looks like secret writing, but the first two parts are only packed. Base64url is another alphabet for bytes, made so that a text can travel in a header or an address. It has no key, so anybody can open it. You have just done so without knowing any secret.

## Step by step

**1. Three parts.** Split at the dots and count. Two parts or four are something else, and we need not look further.

**2. Unpack.** The way back is the way in, from the end:

```js
JSON.parse(Buffer.from(part, "base64url").toString("utf8"));
```

First bytes, then text, then an object. The middle step matters: one Hindi letter takes three bytes, and an emoji four. Whoever takes one byte for one letter gets broken names, and does not notice as long as the test names are in English letters.

**3. Expect junk.** This text comes from outside. `JSON.parse` throws when it is not JSON, so it stands in a `try`. And `null`, `7` and `[]` are good JSON too: ask whether you really have an object before you use its names.

**4. Look for private names.** Go through the keys of the payload and keep those that are on the list.

## What this means

- **Nothing private goes into a pass.** It lies in the browser, it travels with every request, it may land in a log. Whoever sees it once can read the phone number in it. Put in an id, and look up the rest on the server.
- **Reading is not believing.** A pass with a wrong signature was read just as well. A visitor can unpack theirs, change the flat and pack it again. What proves that the office wrote it is the third part, and that is the next problem.

## Common mistakes

- **`atob` alone.** It knows `+` and `/`, not `-` and `_`, and it gives bytes, not text.
- **`replace("-", "+")`** changes only the first one. Use `replaceAll`.
- **Thinking that a pass is hidden** because nobody can read it at a glance.

At work the package `jsonwebtoken` has `decode` for this. It is good for looking, for example while you search for a bug, and never for letting somebody in.

## The whole solution

[[code-tabs]]
