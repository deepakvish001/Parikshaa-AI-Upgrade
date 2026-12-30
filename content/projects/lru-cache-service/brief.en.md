## Background

A college library has one old catalogue, and every reading of it takes its time. In the week before the exams the whole second year looks up the same four books. The catalogue answers the same question two thousand times, and the queue at the desk reaches the stairs.

## Your task

The server and the catalogue are there. Write the small memory between them: a cache that keeps the books people use, forgets the ones nobody asks for, and never shows a shelf where the book no longer stands. The catalogue counts its readings, so everybody can see what you spared it.

## What it tests

- Which book leaves when there is room for no more
- A crowd that asks for one missing book in the same moment
- What must never go into a cache
- A change that meets a reading already under way
