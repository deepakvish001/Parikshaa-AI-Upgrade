## Background

The class representative of a diploma batch keeps shared notes: lab hours, exam rules, library fines. There are now sixty pages, and the group chat asks the same things every night. A language model could answer, but it has never seen these notes. Asked alone, it makes up a fine that sounds right.

## Your task

Build the part between the notes and the model. Cut the notes into pieces, find the few that fit a question, show only those to the model, and check that its answer names a piece it was shown. When the notes do not know, say so.

The model here is a made-up one with fixed answers, so you need no key and no internet.

## What it tests

- Finding the right text before a model sees anything
- Staying inside a budget of words
- Never passing on a source that does not hold
- Treating text from a note as text, not as an order
