## The idea

Opening a connection is slow work: find the computer, greet each other, log in. Asking a question on an open connection is quick. So a server opens the database once, when it starts, and every request uses what is open already.

In an ES module `await` may stand at the top of the file. The program waits on that line, and `app.listen` comes after it. When the server takes its first request, `db` is ready.

[[code-tabs]]

## One client, many connections

Do parents now have to queue for one connection? No. A `MongoClient` keeps a **pool**: a set of open connections. A question takes a free one and gives it back after the answer. If none is free, the client opens another, up to a limit (`maxPoolSize`, 100 unless you change it). A client for each request throws this away: each one builds its own pool, uses it once, and leaves it open.

## If the first connection fails

The driver keeps trying for 30 seconds (`serverSelectionTimeoutMS`, unless you change it). Then `await openDb()` throws, the program ends with an error, and `listen` is never reached. That is good: a server that cannot reach its data should not take requests. The error stands in the log, and whatever runs the program, such as Docker or systemd, can start it again. Do not catch the error only to go on without a database.

## Common mistakes

- **Opening in a route or a middleware.** Both run for every request, so it is a new client each time.
- **Listening first.** Between `listen` and the open database there is a gap. Whoever asks in it gets a 500.
- **`if (!db) db = await openDb()` at the first request.** One after the other it works. But when eight come together, all eight see an empty `db`, and all eight open one.
- **The list in a variable.** It is quick, but new notices never reach the database, and a restart forgets them.
