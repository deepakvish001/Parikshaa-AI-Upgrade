## Background

The night before the exam one good set of notes goes round a hostel. Sixty students put the same file into the college locker, each under a name of their own: `ds-final.txt`, `maths.txt`, `from-riya.txt`. The disk holds sixty copies of one text, and by midnight nobody can upload anything.

## Your task

The server and the disk are there. Write the locker between them: every student sees their own names, and the disk keeps each content once. When a name goes, the content stays as long as somebody else needs it, and not a minute longer.

## What it tests

- Telling a name from the thing it points to
- Knowing when nobody needs a thing any more
- A limit for each student that stays fair
- An upload and a clearing of the same content in one moment
