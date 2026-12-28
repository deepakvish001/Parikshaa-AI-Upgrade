At six in the morning the control room calls every hill post for the night's rain. Some lines are dead, and the engineer who mends them wants the whole list, with reasons.

`ask(name)` from the given `posts.js` calls one post: its promise gives the rain in mm, or is rejected with the line's own error. **Write `round(names)` in `round.js`**, an async function:

- It asks **all posts at once**, and is finished only when every one has answered or failed.
- **All answered:** it returns the readings, in the order of `names`. For no names that is an empty list.
- **One or more failed:** it throws **one** error:
  - its `message` is like `2 of 4 posts did not answer`;
  - its `errors` is a list with one `Error` for each post that failed, in the order of `names`, not in the order of failing;
  - each of these has the message `no answer from Kalgaon`, and its `cause` is the line's own error, the very one `ask` gave.

No failure may end the program behind the back of `round`.

`node main.js tuesday.json` prints, with exit code 2:

```
round failed: 2 of 4 posts did not answer
- no answer from Kalgaon
  because: connect to 10.4.0.2 (ECONNREFUSED)
- no answer from Rohni Pass
  because: connect to 10.4.0.4 (EHOSTUNREACH)
```

With `--lines` after the file, `main.js` also prints how many lines were open together.
