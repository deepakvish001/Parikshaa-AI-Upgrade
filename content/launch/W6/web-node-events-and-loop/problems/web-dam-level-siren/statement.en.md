A dam's gauge calls out what it sees, and those on watch answer. **Write `setWatch(dam)` in `watch.js`.** `dam` is an `EventEmitter` from Node's `node:events`: `main.js` makes one for each dam, gives it to `setWatch` once, and then sends the events of `day.txt`.

| Event, with its value | What happens |
|---|---|
| `level`, metres | First `noted: 412 m` is printed, then `keeper hears: 412 m` |
| `danger`, metres | Only the first time: print `siren: 415 m`, then send the event `open-gates` on the same dam with the same metres. Any later `danger` changes nothing |
| `shift-over`, no value | The keeper goes home: his line is no longer printed, the `noted` line still is. May come twice, or before any level |

Each dam has its own siren and its own keeper.

`main.js` prints `[` with the event before it sends it, and `]` right after. All your lines stand between the two.

**Example.** `day.txt` as given prints

```
[ Tons level 412
noted: 412 m
keeper hears: 412 m
]
[ Tons danger 415
siren: 415 m
gate room: open at 415 m
]
[ Tons shift-over
]
[ Tons level 409
noted: 409 m
]
day over
```

The `gate room` line comes from `main.js`, which listens for `open-gates`.
