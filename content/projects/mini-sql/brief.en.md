## Background

The office of a hostel keeps its lists in memory: students, fees, guests. The warden's questions change every day. "Who from Delhi has less than 50?" "How much mess money came in?" Nobody wants to write a new page for each of them. The warden has learnt a little SQL at school.

## Your task

Build the engine that answers him. A query comes in as a text. You read it by a small grammar, check its names, and work out the rows. When something is wrong, say what, and at which place in the text.

## What it tests

- Turning a text into pieces, and pieces into a tree
- Why `AND` binds tighter than `OR`, and how a grammar says so
- NULL, which is not equal to anything, not even to itself
- Order, limits and groups, step after step
- An error that helps the person who typed it
