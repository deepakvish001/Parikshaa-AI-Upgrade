## Background

A small bank serves one lane of shops and a hostel. People pay the rent on the 1st, the milkman on the last day of the month, and send money at once when a phone rings. Last month a rent went out twice, and one went out on 3 March because February has no 31st. The books were 700 rupees off.

## Your task

The server and the calendar are there. Write the ledger: every movement in two rows, transfers for now, for a day and for each month, and a record of the ones that could not be paid. Sometimes a hundred days end at once.

## What it tests

- Double entry, and why it finds mistakes
- Dates: months of 28, 30 and 31 days
- Doing what is due in the right order, however late you come
- One request sent twice, and two in the same moment
- A restart that nobody notices
