## The idea

The letter is a small test: only a person who can read this mailbox can bring back what we wrote into it. The test is worth something only if there is **no other way to the token**. The old code had three other ways: count it, get the letter to point somewhere else, or let a program open it.

## Step by step

**1. A token nobody can guess.** The patient's number was the token, so patient 8 could try 7 and 9. Take 32 bytes from the system's own source of chance:

```js
const token = randomBytes(32).toString("base64url");
```

That is 43 characters, and `base64url` needs no coding in an address. `Math.random()` is not made for secrets: its next values can be worked out from earlier ones.

**2. The address from the settings.** The `Host` header is written by whoever sends the request. If the link is built from it, a stranger can sign up with your email and a host of their own. You then get a real letter from the clinic whose link brings the token to them. People call this *Host header poisoning*. `process.env.SITE_URL` is chosen by us alone.

**3. Opening is not confirming.** Many mail programs open every link to look for danger before the person sees the letter. A `GET` should change nothing, so it only sends the page. The button on the page sends the `POST`.

**4. Once, and only its own patient.** Find the patient **by the token**, then take the token away:

```js
await updatePatient(patient.id, { confirmed: true, token: null });
```

Now a confirmed patient holds `null`. A request with `{"token": null}` would find them, so ask first whether the token is a text at all.

## Common mistakes

- **Trusting `X-Forwarded-Host` instead of `Host`.** The sender can write that one too.
- **Sending the token back in the answer** "to make testing easier". Then nobody needs the mailbox.
- **Asking for the confirmation only on the page.** The server must refuse the booking itself, with `403`.

Here the token is kept as it is and has no end. Both change in the next problem, where a link can do more harm. At work a mail service sends the letter; the rest is the same.

## The whole solution

[[code-tabs]]
