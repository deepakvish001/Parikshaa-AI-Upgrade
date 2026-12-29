## Check the bytes, then read them

A webhook is a request like any other: whoever finds the address can send one. The signature proves that the sender knows the secret. It is made over the exact text the gateway sent. If you read the JSON and write it out again to sign that, one space or one Hindi letter written another way gives another signature, and a true event is refused. So sign `raw`, before anything else touches it. Compare with a function made for secrets, which takes the same time wherever the first difference is.

## Let the write be the question

The natural code asks "do I know this event?", and if not, sends the receipt and writes the row. Between the question and the row lies a slow message. Ten copies of an event ask in the same moment, all hear "no", and ten receipts go out.

Turn it round. Give the event's id a `UNIQUE` rule and write the row first, telling the database to skip it when the id is there. The write says how many rows it changed. Of ten copies one changes a row, and that one sends the receipt. The other nine answer `seen`. No lock is needed, and it holds after a restart, because the memory of it is the ledger itself.

## A ledger is only added to

You could keep one row for a payment and change its state at every event. Then a refund that comes first has no row to change, and you need a rule for every order. With a ledger each event is one row that never changes. What was paid is a sum, what was refunded is a sum, and the state follows from the two. A sum does not care about order.

Money is whole paise. A part of a rupee in a floating number is a small error waiting for a large total.

## What is still open

If the server dies after the row and before the receipt, that receipt never goes out. The usual cure is an **outbox**: write "send this receipt" as a row in the same transaction, and let a worker send what is still open. A message may then go out twice after a crash, but it is never lost. No design gives you "exactly once" over a network for free: you choose which of the two mistakes you can live with.
