## Background

The help desk of a college has a new helper: a language model. It cannot see any fee or any room by itself. It can only say "please look up the fee of roll 7", and somebody has to do that and bring the answer back. That somebody is a program, and it is called an agent.

## Your task

The model is there, and so are the desks. The part between them asks once and gives up. Write the loop: ask the model, run what it wants, tell it what came out, and go on until there is an answer. Models ask for wrong things, desks do not always answer, and some models never stop.

The model here is a made-up one with fixed answers, so you need no key, and the same question always goes the same way.

## What it tests

- The loop at the heart of every AI agent
- Never trusting what a model asks for
- Which work may be done again, and which may not
- Stopping in time
