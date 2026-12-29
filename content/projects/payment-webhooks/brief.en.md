## Background

A college fest sells its tickets online. The student pays in a UPI app, and the payment gateway then tells the fest's server: this money came. It tells by a **webhook**, a request from its server to yours. Networks lose answers, so the gateway tells you twice, or ten times, or in the wrong order.

## Your task

The server is there and it believes everything it hears. Write the part that knows better: check who is speaking, count each event once, send each receipt once, and keep a ledger that adds up after a restart too.

## What it tests

- Making sure who sent a message
- Work that must happen once, however often it is asked for
- Letting a database decide between ten requests of one moment
- Events that arrive late, twice, or in the wrong order
- Money as whole paise in rows that are only ever added
