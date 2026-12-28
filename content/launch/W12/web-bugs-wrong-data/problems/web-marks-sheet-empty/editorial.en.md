## What we saw

Asha's name is there and her marks are not. Nothing is red, nothing is in the log, and the status is `200`. So we read the body:

```
GET /api/students/66f0a1b2c3d4e5f600000101  200
{"roll":1,"name":"Asha Kulkarni","marks":[]}
```

The page tells the truth: the server found the student, and found no marks. A query that finds nothing is no error. It is an empty list.

## What to ask next

The marks do exist, because the Algebra list shows them. So the question is not "where did they go" but "what did we search for". The best clue is in the report: the mark given on Monday shows on the sheet but not in the test's list. The old ones do it the other way round. There must be two kinds of marks. Print one of each from the database:

```
{ test: new ObjectId('66f0a1b2c3d4e5f600000201'),
  student: new ObjectId('66f0a1b2c3d4e5f600000101'), marks: 38 }
{ test: new ObjectId('66f0a1b2c3d4e5f600000203'),
  student: '66f0a1b2c3d4e5f600000101', marks: 44 }
```

There it is. In the old mark `student` is an ObjectId. In the new one it is a text with the same 24 letters and digits. For the database they are as different as `5` and `"5"`.

Everything that comes from an address or from JSON is a text, for JSON has no ObjectId. Somebody has to change it, once.

## The repair

`findById` does change it, but only for its own search. After that, two routes go on with the text they were given: one searches with it, one saves it. Both already hold the document they found, and its `_id` is of the right kind:

```js
res.json({ roll, name, marks: await marksOfStudent(student._id) });
```

```js
await saveMark(_id, found._id, marks);
```

## Repairs that only look right

- **Only the sheet.** Asha's old marks are back, and the report seems solved. But a new mark is still saved with a text, and now no list finds it at all.
- **Reading both kinds.** Search with `$in: [text, id]` and turn the text around in the test's list. Every screen looks right, until a teacher corrects an old mark. The search for the old one is made with a text, finds nothing, and adds a second mark for the same student.
- **`new ObjectId(req.params.id)` as the first line of the route.** It works for good ids. For `/api/students/asha` it throws, and a wrong address becomes a `500` in place of a `404`.

## How to see it sooner

When a list is empty and should not be, print the filter next to one document that it should have found, with `console.log`, not on the page. The log writes `new ObjectId('…')` round one of them and only quotes round the other. On the page, both look alike.

And keep one border: the text becomes an ObjectId where the request comes in, and from there on only the ObjectId travels. A rule in the database that `student` must be an `objectId` would have refused the first wrong mark on Monday, with an error whose `errInfo` names the field.

[[code-tabs]]
