## Background

The hostel cricket league has a live score site. Phones follow a match and ring at each event. All day it runs well. Every night, some time after two, it is gone. In the log stands one line: out of memory. In the morning somebody starts it again.

## Your task

A bigger machine would move the end from two o'clock to four. Find out what the server holds on to, and why it never lets go. There is more than one place. Mend them all, so that a whole season fits, and keep what people really use: the last events, the phones that still listen, the cards that are asked for again.

## What it tests

- Seeing what keeps a thing alive in a language that cleans up by itself
- A list, a listener, a timer and a cache, each with an end
- Forgetting the right things and no others
- Measuring before and after
