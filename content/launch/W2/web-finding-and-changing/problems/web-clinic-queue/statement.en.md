**Write the three functions in `script.js`** so that the clinic's token queue moves.

Each token is one `li` in the list `#queue`, like this:

```html
<li class="token"><span class="number">4</span><span class="name">Meena</span></li>
```

- `addToken(number, name)` puts a new token at the **end** of the queue.
- `addUrgent(number, name)` puts it at the **front**. Its `li` has class `urgent` as well as `token`.
- `callNext()` takes the first token out. The sign `#now` then says, for example, `Token 4, please come in`. On an empty queue, `callNext()` changes nothing and gives no error.

The text `#empty` (`Nobody is waiting`) is hidden with the attribute `hidden`. Show it whenever the queue is empty, and hide it again when someone joins.

`page.js` calls your functions from `Give a token`, `Urgent patient` and `Call next`. `number` is text, because urgent tokens are like `U1` and `U2`.

**Example.** The queue is 4, 5, 6. `Give a token` makes it 4, 5, 6, 7. `Urgent patient` makes it U1, 4, 5, 6, 7. `Call next` takes U1 out, and the sign says `Token U1, please come in`.
