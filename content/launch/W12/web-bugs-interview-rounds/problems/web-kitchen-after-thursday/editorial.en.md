## What I saw first

Sunanda tells three things, and each is worth more than a guess: it began on Thursday, it is right after every start, and then it jumps although she pressed nothing. So something in the **memory** of the program gets spoiled, by a request that is not hers.

First I made it happen. Queue, right. A new token, queue again, right. Then I opened the page of the kitchen, and went back:

```
GET /api/sittings/sunday-noon/sheet
GET /api/sittings/sunday-noon/queue   tokens 3, 5, 1, 4, 2, 6
```

A request that only *reads* the sheet has changed the queue.

## What I asked next

What order is 3, 5, 1, 4, 2, 6? Look at the people: 22, 9, 4, 3, 2, 2. It is the cook's order. Now the diff is short reading. It has six pieces, and the most suspicious one leads nowhere: `queueOf` was written anew on Thursday, and the report is about the queue. But two filters give the same as the old loop. The piece that matters is in `kitchen.js`:

```diff
-    .map((booking) => ({ token: booking.token, ... }))
-    .sort((a, b) => b.people - a.people);
+    .sort((a, b) => b.people - a.people)
+    .map(({ token, name, people }) => ({ token, name, people }));
```

## Where it was

Two lines changed places. The sheet that comes out is the same, so Prakash saw nothing. But `sort` works **in place**: it moves the items of the list on which it is called. Before, that was a new list that `map` had just made. Now it is `sitting.bookings`, the only list there is, and the queue walks through it.

## The repair

Make the new list first, then sort it. `toSorted`, or `[...sitting.bookings].sort(…)`, do the same.

## Why the smaller repairs are not enough

- **Undoing Thursday** brings the turn back and loses the limit for groups, which the trust wants.
- **Going back and writing the limit again by hand** is a new change with new mistakes: `>=` for `>`, and a group of 25 is sent home.
- **Sorting the list in `queueOf`** makes the screen right, and `callNext` still begins with the walkers from Alandi.
- **Taking `sort` out** repairs the door and spoils the kitchen.

## How to see it sooner

"Right after a restart" means memory. Then ask which request writes to it, the ones that should not above all: open every page once, and compare the first page before and after. And when you read a diff, ask of each moved line not only "does the same come out?" but "on what does it work now?"

## The whole solution

[[code-tabs]]
