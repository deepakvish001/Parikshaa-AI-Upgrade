## The idea

Between the database and the parent there is a small step of translation, in both directions.

- **Coming in**, the id is text, because everything in an address is text. In the collection `_id` is an `ObjectId`. To the database these are two different types, so they are never equal. Turn the text into an `ObjectId` first.
- **Going out**, the document becomes the shape that you promised: `id` in place of `_id`, a plain day in place of a `Date`, and only the fields that a parent may see.

[[code-tabs]]

## Three answers, not two

`new ObjectId("hello")` throws an error, and Express would turn it into a `500`. But the server is not broken; the request is. So ask `ObjectId.isValid(id)` before, and answer `400`.

A well written id can still belong to nobody. Then `findOne` gives `null`, with no error. That is the `404`, and you must look for it yourself.

`id: slip._id` needs no more work: an `ObjectId` writes itself into JSON as its 24 characters. A `Date` does too, but as `2026-07-14T00:00:00.000Z`, so we keep the first 10 characters.

## Common mistakes

- **`findOne({ _id: req.params.id })`** compares text with an `ObjectId`. Every slip is "not found", and no error tells you why.
- **No check at all.** `GET /slips/hello` becomes a `500`.
- **Only counting 24 characters.** Twenty-four times `z` passes that test, and then `new ObjectId` throws.
- **Taking out `savedBy` and sending the rest.** It looks right today. The day the office adds a field `remark`, every parent can read it. Name what goes out, not what stays in.
