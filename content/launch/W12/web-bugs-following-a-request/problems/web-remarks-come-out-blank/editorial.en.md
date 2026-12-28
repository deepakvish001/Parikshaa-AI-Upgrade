## What we saw

The page says "Saved for roll 7", and the new line in the list has no words. The network panel tells us which side loses them. The page sends:

```
POST /api/remarks/7
{"text":"Homework not done","call":true}
```

And the server answers:

```
201   {"id":3,"date":"2026-11-10","roll":7,"text":"","call":false}
```

So the page is right, and the words get lost on the server. The date is made by the server and the roll number stands in the address. Only what was in the **body** is missing.

## What to ask next

The log shows `POST /api/remarks/7 201` and no error. But the marks arrive, and they are sent in the same way. So we print `req.body` in both routes:

```
undefined
POST /api/remarks/7 201
{ marks: 19 }
PUT /api/marks/7 200
```

The remark has no body at all. In Express 5 `req.body` is `undefined` until something reads the body. That something is `express.json()`. And the route is polite: `req.body ?? {}` and `text = ""` turn nothing into an empty remark. This is allowed in our app, so nobody complains.

Now read `server.js` from top to bottom:

```js
app.use("/api/students", students);
app.use("/api/remarks", remarks);
app.use(express.json());
app.use("/api/marks", marks);
```

A request walks down these lines, and stops at the first one that answers. A remark is answered in line two and never comes to `express.json()`. The marks pass it on their way. That is the whole difference.

## The repair

Read the body before the first route that may need it, and after the log:

```js
app.use(requestLog);
app.use(express.static("public"));
app.use(express.json());
```

## Repairs that only look right

- **Refusing an empty text** with `400`. There are no more blank lines, but Farhan's words still do not arrive, and "notebook seen" is no longer possible. This hides the sign and leaves the cause.
- **Passing the words in the address** with `?text=…`. The page works again. Another sender of the same JSON still gets a blank remark.
- **Reading the body by hand** in the route, with a `catch` that returns `{}`. Now a half body is saved as a blank remark, and the sender hears `201`. It should hear `400` and "The body is not JSON", as for the marks.
- **Putting `express.json()` on the very first line**, above the log. All answers are right. But a body that is not JSON goes straight to the error handler and leaves no line in the log, and that is the request that you will look for one day.

## How to see it sooner

- When something is empty, follow it from the start: what was sent, what came in, what was saved. Print `req.body` at the door of the route.
- Compare with a neighbour that works. The difference between the two paths is a short list.
- Think of `server.js` as a corridor: first what is for everybody (log, files, body), then the routes, then "no such address", and the error handler last.

[[code-tabs]]
