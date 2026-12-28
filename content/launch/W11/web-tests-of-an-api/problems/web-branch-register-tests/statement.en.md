The courier office in Nagpur keeps a register of its branches in files, so that nothing is lost at night. `register.js` and `app.js` are right. The tests are not: run them **twice** and they turn red, and the office's own register in `data` has changed. **Rewrite `register-test.js`.**

`await openRegister(folder)` opens the register kept in that folder; an empty folder is a register without branches. `createApp(register)` gives the Express app, which your test starts.

| Request | Status | Answer |
|---|---|---|
| `POST /branches` with `{"code": "NGP-7", "town": "Wardha"}` | 201 | JSON: the branch, with `code` and `town` |
| the same with a code that is taken | 409 | The old branch stays as it was |
| `GET /branches` | 200 | JSON: a list of all branches, **ordered by `code`** |
| `DELETE /branches/:code` | 204 | 404 if there is no such branch |

What was added or deleted stays so when the register is **opened again** on the same folder, by an app started later.

**Rules for your tests**

- Each test begins with an empty folder of its own and does not need another test. No folder is left after the run.
- No test opens `data`.
- They are green on every right copy of the two files, and red on each copy with one bug.

**Not promised:** the names of the files in a folder, and that a branch has no other fields.

Only `express` is installed. Example: after `NGP-8` and then `NGP-3` are added, the list begins with `NGP-3`.
