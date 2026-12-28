## The idea

Only one place sees every student who is saved, from every computer: the database. So the rule belongs there. A **unique index** on a field lets the database refuse a second document with the same value, whoever sends it and however close together they come.

[[code-tabs]]

`createIndex` may run at every start. If the same index is there already, nothing happens. If the collection already held a value twice, the index could not be made, and you would see an error at once.

## Reading the error

The refused insert throws an error with `code` 11000. Its `keyPattern` is the key of the index that said no, for example `{ phone: 1 }`, so the name of the field is there to be read. There is no need to cut it out of the message.

Every other code goes on with `throw err`. A student without a name breaks another rule (code 121), and a lost connection is another story again. If you call all of them "taken", the clerk looks for a second student who does not exist.

## Common mistakes

- **Look with `findOne` first, then insert.** It works when you try it alone. When six clerks save together, all six look, all six find nothing, and all six save. You may still look first for a friendlier page, but the rule must be in the database.
- **One index over both fields**, `{ admissionNo: 1, phone: 1 }`. Then only the *pair* must be unique: the same number with another phone gets in.
- **A fixed field name in the answer.** The clerk corrects the number while the phone was the problem.
