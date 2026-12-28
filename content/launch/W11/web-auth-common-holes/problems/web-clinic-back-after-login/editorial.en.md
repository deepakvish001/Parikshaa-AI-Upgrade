## The idea

Everything in a request is written by somebody outside, also a hidden field of our own form. Here two such things were believed: an **address**, and the **shape** of a value.

## Step by step

**1. Why a free `next` hurts.** Somebody sends Kavita a link to our real login page, with a `next` that leads to a copy of our site. She looks at the address, it is ours, she logs in, and the next page says that the password was wrong. She types it again, on the copy. This hole is called an **open redirect**.

**2. Say what a path of our own is.**

```js
const OWN_PATH = /^\/(?![/\\])\P{Cc}*$/u;
const ownPath = (next) => (typeof next === "string" && OWN_PATH.test(next) ? next : "/");
```

`//pharmacy.example` means "the same protocol, but this host". Browsers read a `\` in an address as `/`, so `/\pharmacy.example` is the same thing. They also drop tabs and line ends, so a tab between two slashes disappears. Express writes a tab as `%09`, which is harmless, but another library may not: refuse it here. `\P{Cc}` means "any character that is not a control character".

**3. Use it at every redirect.** Whoever is logged in and opens `/login` is sent on as well. That second road is easy to miss.

**4. Texts must be texts.** JSON can hold an object where we expect a password. The store takes an object as a **condition**: `{"$ne": "x"}` says "anything but x", and nearly every password fits. Nobody had to know it. This is called **NoSQL injection**. So look at the shape before asking the store:

```js
if (typeof email !== "string" || typeof password !== "string") {
  return res.status(400).json({ error: "Email and password must be texts" });
}
```

A form can send a wrong shape too: a field that comes twice is a list.

## Common mistakes

- **`next.startsWith("/")` alone.** The two bad ones above start with a slash.
- **Refusing `//` anywhere.** `/appointments?back=https://…` is an honest path, and `/\` still passes.
- **`next.includes("clinic.example")`.** That text can stand anywhere, also in the path of another site.
- **Checking only the password.** With a condition for the email, one common password opens somebody's account.
- **`String(email)`.** It hides the wrong shape: a list with one email becomes that email.

In a real app the store would hold only a slow hash of the password. The check of the shape stays, for every field that goes into a filter. A `zod` schema does it for a whole body.

## The whole solution

[[code-tabs]]
