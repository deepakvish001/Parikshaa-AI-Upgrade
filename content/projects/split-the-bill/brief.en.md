## Background

Five friends go to Goa. Riya pays for the train, Aman for the hotel, Zoya for the dinner that Kabir did not eat. On the way home nobody knows who owes whom, and the note on Riya's phone is one rupee wrong.

## Your task

You get a server, a database helper and an almost empty file. The requests and their answers are fixed. The tables, the code and its files are yours. Split each expense to the last paisa, keep the balances right when an expense is changed or deleted, and say in a few payments how all of it is settled.

## What it tests

- Money that does not divide, and a rule for what is left over
- What to store, and what to work out from it
- Turning a tangle of debts into a short list
- An old expense that touches somebody who has already left
- Two changes in the same moment
