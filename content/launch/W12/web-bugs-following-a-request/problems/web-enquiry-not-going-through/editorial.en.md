## What we saw

The page shows "Something went wrong". Those are the server's own words, from its last function in `server.js`. So the request arrived, and the server broke while it worked on it. The status is `500`, not `404` or `400`.

## What to ask next

A `500` always has a story, and it is in the log:

```
POST /api/enquiries
TypeError: Cannot read properties of undefined (reading 'replace')
    at tidyPhone (.../lib/phone.js:3:23)
    at .../routes/enquiries.js:16:17
    at Layer.handleRequest (.../node_modules/router/lib/layer.js:169:33)
```

Read it from the top. The first line says **what**: something was `undefined`, and we called `.replace` on it. The next lines say **where**, the newest call first. Skip all that is in `node_modules` and look at the lines with our own files.

- `lib/phone.js:3` is where it broke. But `tidyPhone` only does what it is told: it was given nothing.
- `routes/enquiries.js:16` is who gave it nothing. That line reads `req.body.mobile`.

Now look at the other end. `public/enquiry.js` sends `name`, `phone` and `course`. There is no `mobile`. A field that is not there is no error in JavaScript, it is `undefined`, and it travels on until someone uses it.

## The repair

The same thing had two names, one on each side. The report says that what is sent must stay, so the server learns the page's word:

```js
const phone = tidyPhone(req.body.phone);
```

## Repairs that only look right

- **Making `tidyPhone` quiet** with `(text ?? "")`. The error is gone and so is the phone number: the first enquiry is saved with an empty phone, the second is refused as "already in our list". The line that broke is often not the line that is wrong.
- **Renaming the field on the page.** Our page works again, and every other site that sends `phone` is still refused.
- **Reading the right field and only taking the spaces out.** `98450 12345` now works, but `+91 98450-12345` is saved as another phone. The tidying that was there had a reason.

## How to see it sooner

Open the network panel and read the body that was sent, next to the line that reads it. When both sides must agree on names, check the body in one place, at the door, and answer `400` with the name of the field that is missing. Then this bug would have said "phone is missing" on Monday morning.

[[code-tabs]]
