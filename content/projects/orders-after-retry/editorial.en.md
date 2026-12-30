## Silence is not a no

When the app hears nothing, it cannot know what happened. Perhaps the order never arrived. Perhaps it was cooked, and only the answer was lost. So it must ask again, and the server must be able to tell "again" from "new". That is all a key does, but it does it only if the server handles it with care at every step.

## Write the key down before you act

The old code remembered the key when the order was done. The kitchen takes a moment, and in this moment the second request finds nothing and starts a second box. So the key goes into the database first, and only then does the kitchen hear of it.

Do not look first and write afterwards: two can look at the same time. Let the table refuse the second row with a unique rule on it, and see whether yours was taken. **Writing is the look.** This works with ten servers as well, where a lock in one process would not.

## What the key stands for

Every app counts its keys in its own way, so two shoppers can come up with the same one. Looked up alone, it hands one person's order to another. The key belongs to the shopper, and both make up the unique rule.

It also belongs to one order. If the same key comes with another count, somebody has made a mistake, and a friendly yes hides it: the shopper waits for 4 and gets 2. Compare, and say so.

## Working, done, or gone

There are three things to know about a try. It is at work: say so and let the app ask again. It is done: give the first answer. It has failed: then nothing happened, and the key must be free. If you store the failure like an answer, a kitchen that was closed for a minute is closed for this shopper for ever.

## One row, one truth

Orders in a file and keys in memory live two different lives, and a restart shows it. Here the key stands in the row of the order, so neither exists without the other.

One gap remains. If the server dies while the kitchen is cooking, the row says "at work" for good. Then somebody must ask the kitchen what it did. No table can know that by itself.
