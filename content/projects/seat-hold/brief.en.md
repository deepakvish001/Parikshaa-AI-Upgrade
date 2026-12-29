## Background

A cinema sells its seats online. You press a seat and it is yours for 5 minutes. Pay in that time and it is sold to you. On a Friday evening two people press the last seat in the same second.

## Your task

The server is there and it answers. The part that decides who gets a seat is almost empty. Write it: hold a seat, let the hold end, sell the seat once, and remember what was sold when the server restarts.

## What it tests

- Two requests that arrive in the same moment
- Things that end by themselves, with a clock you do not own
- An answer that is the same the second time
- What must be written down, and what may be lost
- Reading a spec, and changing one file of a few
