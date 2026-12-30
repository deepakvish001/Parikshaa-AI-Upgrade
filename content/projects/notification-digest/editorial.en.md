## Decide the moment once

You could look at every waiting event each minute and ask: is it their hour, is it quiet, is it urgent? Then the rule is spread over every look, and a clock that jumps from 19:50 to 20:10 misses 20:00. Instead, work out one number when the event comes: the moment it is due. An urgent event is due now. Any other is due at the next `hour`. If that moment is in quiet hours, it is due at their end. From then on `tick` asks one easy question: what is due by now?

This also makes a changed choice cheap. Work out the number again for what still waits, and nothing else has to know.

## Hours belong to a place

The clock counts from a moment in 1970 and knows no country. "Eight in the evening" is a fact about India. Add 5 hours 30 minutes before you ask for the hour or the day, and take it off again at the end. The server stands in another zone, so its own idea of the hour is of no use. Quiet hours over midnight are two pieces of a day: late **or** early, not late **and** early.

## Fix the message, then send it

The line can fail in two ways, and from your side both look the same. If you give up, a message may be lost. If you send again, it may come twice. The way out has two halves. You keep trying, and the gateway knows a `key` it has seen.

But the key only helps if it always means the same words. Suppose the digest went out, the answer got lost, and a new event comes. A digest made fresh for the second try now has another line in it. With the old key that line is dropped, with a new key the first lines come twice. So first write the message down as a row, with its lines, and mark its events as packed. Then send that row, with its number as the key, until it is through. This is called an **outbox**.

## The order of two writes

Mark the row as sent only after the gateway has answered. The other way round, a break between the two loses the message for good. Trying once too often is harmless here. Trying once too little is not.
