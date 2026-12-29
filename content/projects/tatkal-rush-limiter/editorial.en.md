## A count is not enough

"Three tries a minute" sounds like a number that goes up and is set back to zero. But when is it set back? If a new minute begins at a border, a user taps three times just before it and three times just after: six tries in two seconds. The rule says *any* 60 seconds, so look back from now. Keep the times of the tries that passed, drop those that are a minute old, and count the rest.

The same list answers the second question. When it is full, room comes when its oldest time leaves. That is the wait, rounded up to a whole second, so that nobody who obeys it is sent back again.

## A bucket without a timer

It is tempting to run a timer that drops a token into every bucket. With a million users that is a million small jobs, almost all of them for people who went home. Instead, count at the moment somebody asks: how many whole tokens came back since the last look?

The trap is the time you write down afterwards. If you write *now*, the part of a token that had already passed is thrown away, and a user who asks every second never gets one. Move the time on by whole tokens only. When the bucket is full it gains nothing, so there the time is now.

## Ask first, then look

The rule comes from another office, and your code waits for it. If you read the count before that wait, ten taps all read "none so far" and all ten pass. Ask for the rule first. Then look and change without a gap: in Node nothing may wait between the two, in Python a lock stands around them.

## What it costs

A window keeps up to `max` times for a user, a bucket keeps two numbers whatever its size. That is one reason big sites like buckets. Both must forget users who have been quiet for long, or the memory only grows.
