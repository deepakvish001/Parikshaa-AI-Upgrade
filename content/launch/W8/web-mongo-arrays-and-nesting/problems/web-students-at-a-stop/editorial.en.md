## The idea

A filter names a field and the value it must have. When the field sits **inside an object**, its name is the whole way to it, with a dot at each step: `home.stop`. A name with a dot must stand in quotes, or JavaScript cannot read it.

[[code-tabs]]

## What the database does

For each student it goes to `home`, then to `stop`, and compares. If there is no `home`, there is nothing to compare: the student is simply not found, and nothing breaks. That is why the students of the hostel need no line of their own.

The way can be longer. If a stop were an object too, you would write `"home.stop.name"`.

## Common mistakes

- **`{ stop }`** looks for a field `stop` on the document itself. No student has one, so the list is empty, and there is no error to warn you. When a search finds nothing at all, look at the path first.
- **`{ home: { stop } }`** asks for students whose *whole* `home` is `{stop: "Peepal Chowk"}` and nothing more. Ours also hold `village` and `km`, so none of them fits.
- **Reading all, then `filter` in JavaScript.** It brings the entire school over to find nine children. And `s.home.stop` throws an error at the first student without a `home`.
- **A pattern in place of the text.** `new RegExp(stop)` also finds `Peepal Chowk Market`.
