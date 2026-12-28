Each morning a list of orders reaches a dam's gatehouse: open this gate so many centimetres. Refusing some of them is normal. A mistake in the program or its data is not, and nobody may take it for a refusal.

`gatehouse.js` is given: it finds a gate, says how far it opens, and turns it. **Write two files.**

**`gate-error.js`** exports the class `GateError`, made with `new GateError(code, message)`. It is an `Error`, and its `name` is `GateError`.

**`orders.js`** exports

- `giveOrder(name, cm)`: turns the gate and returns the line from `turnGate`, or throws a `GateError` and turns nothing. Look in this order:

| Order | `code` | `message` |
|---|---|---|
| unknown gate | `NO_GATE` | `no gate called river` |
| gate is locked | `LOCKED` | `the south gate is locked` |
| wider than the gate opens | `TOO_WIDE` | `the canal gate opens 60 cm at most` |

- `runOrders(orders)`: takes a list of `{ name, cm }`, prints each returned line, and returns how many were carried out. For a refused order it prints `refused LOCKED: the south gate is locked` on standard error and goes on. **Any other error**, with a `code` or without, ends the program as it is: no `refused` line, no later order, exit code 1.

`node main.js morning.txt` prints on standard output:

```
north gate: 40 cm
canal gate: 60 cm
carried out: 2 of 5
```
