## A page begins at a place, not at a number

"Skip 10, give me 10" is the first idea. It counts from the top, and the top moves. Two new comments come in, everything slides down by two, and page 2 begins with two comments you have just read. If two are taken away, you miss two.

So do not say how many you have read. Say **where** you are. For the newest first that place is the id of the last comment you got, and the next page is "smaller than this id". New ones on top do not touch it. The database also likes it: with an index it jumps to the place, and does not count its way there.

With the most liked first, likes alone are not a place, because many comments have 0. Add the id, so that no two comments share one place. And put both values **into** the cursor. If you store only the id and look its likes up later, somebody presses like on that very comment, the place moves up, and the reader gets old pages again.

## Ask for one more

Does anything follow? A second query could tell. It is easier to ask for `size` + 1 rows, show `size` of them, and use the last one only as the answer to that question.

## Deleted is not gone

If the row goes, its replies hang from nothing. Some sites delete the whole branch, and one angry student takes 40 answers down too. Keep the row and take out what the person said: name and text leave the database, not only the page. The place in the talk stays.

## Numbers you keep, and numbers you count

How many replies hang below a comment, at every depth? To count that for each of ten comments on a page is slow, and a query for each of them is slower still. Comments are read far more often than written, so here it pays to keep the number at the comment. A new reply adds 1 to everyone above it, which is as many rows as the thread is deep.

But a kept number is a second copy of the truth. It must change in the **same** transaction as the row it counts, and only if that row really changed. Two likes from one student add one row, so they add 1. "Read the number, add one, write it back" loses likes as soon as two people press at once.
