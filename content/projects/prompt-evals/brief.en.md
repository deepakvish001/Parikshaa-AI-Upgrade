## Background

The admission office of a college has a help desk with a language model. Its prompt is a page of text, and everybody improves it. On Monday somebody made the answers shorter. On Tuesday the fee was wrong, and nobody could say since when.

## Your task

Write the tool that tells them. It gives the model a set of questions with a known answer, a few at a time, and checks each answer in the way that fits it. A question that goes wrong must not stop the others. Then it puts two runs side by side: what got better with the new prompt, and what got worse.

The model here is a made-up one with fixed answers, so you need no key and no internet.

## What it tests

- Judging free text by clear rules
- Doing many slow things at once, but not too many
- Telling a wrong answer from no answer
- Comparing two runs fairly
