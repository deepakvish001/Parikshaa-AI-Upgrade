## Background

On the day before the exam the college pins up a list: who sits where. It is made by hand, in one night. Two students of one subject must not sit side by side, some students cannot climb stairs, and at eight in the morning a pipe bursts and a whole room is closed.

## Your task

Build the service that makes this list, and keeps it. You get a server, a database file and a slip printer, and an almost empty `{{main}}`. The tables and the files are your design. The rule for who sits where is fixed, so that everybody who runs it gets the same list.

## What it tests

- Choosing tables and splitting work into files
- A rule kept apart from storage, so that it can be read
- Changing one part of a plan and leaving the rest alone
- The same request twice, also in one moment
- An answer that says why something is not possible
