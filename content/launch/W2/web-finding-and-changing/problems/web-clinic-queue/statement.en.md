At the Sundarpur clinic people wait with paper tokens. The desk has three buttons, but nothing happens yet. **Write the three functions in `script.js`** so that the queue on the page moves.

Each token is one `li` in the list `#queue`. The three that are there already look like this:

```html
<li class="token"><span class="number">4</span><span class="name">Meena</span></li>
```

- `addToken(number, name)` puts a new token like these at the **end** of the queue.
- `addUrgent(number, name)` puts a new token at the **front**, before all others. Its `li` has the class `urgent` as well as `token`.
- `callNext()` takes the first token out of the queue. The sign `#now` then says, for example, `Token 4, please come in`. If the queue is empty, `callNext()` changes nothing and gives no error.

The text `#empty` (`Nobody is waiting`) is hidden with the attribute `hidden`. Show it whenever the queue is empty, and hide it again when someone joins.

`page.js` calls your functions when someone presses `Give a token`, `Urgent patient` or `Call next`. `number` is text, because urgent tokens have numbers like `U1` and `U2`.

**Example.** The queue is 4, 5, 6. `Give a token` makes it 4, 5, 6, 7. `Urgent patient` makes it U1, 4, 5, 6, 7. `Call next` takes U1 out, and the sign says `Token U1, please come in`.
