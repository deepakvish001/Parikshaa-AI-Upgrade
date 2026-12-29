## Nothing is forgotten while somebody holds it

Both languages clean up by themselves. But they only throw away what nobody can reach any more. A leak here is not lost memory. It is memory that somebody still holds: a list, a map, a function in a timer. So do not ask "who forgot to free this?" but "who can still reach it?", and follow the line back to something that lives as long as the server.

Measure first. One kind of load at a time, then clean up, then read the number. If it stays high, you know in which corner to look, and the same number tells you afterwards that you were right.

## The list that only grows

Everybody wants the last events, nobody the first of 50,000. Keep 100. The trap is the number of an event: the old code took it from the length of the list, and once the list is cut, that length stands still. Count on your own. That count also lets you be honest: a phone that was away hears how many events it has missed.

## The function you cannot find again

The old code put a small new function around each phone and kept that. When the phone left, it looked for another function and found nothing. No error, no warning. Two functions that do the same are still two. Keep the thing itself, in a set: then it is there once and can be taken out.

Many phones never say goodbye. The first `send` that fails is the only news you get, so act on it there.

## The timer that remembers

A closed match was gone from the map, and still in memory. The clock held the function, and the function held the match with all its events. Making the timer silent when the match is closed stops the ringing and frees nothing. Whoever starts a timer must keep the way to stop it, and use it.

## A cache is a promise to forget

A cache without a limit is a leak with a good name. Fifty cards, and the one that nobody has asked for the longest leaves first. If you drop the oldest instead, the most popular card is thrown out again and again.
