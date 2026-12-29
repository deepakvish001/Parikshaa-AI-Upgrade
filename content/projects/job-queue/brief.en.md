## Background

The exam cell of a college prints hall tickets for 4,000 students in two nights. Five old printers share the bundles. One jams, one loses power in the middle of a page, and one bundle has a photo so broken that every printer stops on it. In the morning every student must have a ticket, and the staff must know which bundle never came out.

## Your task

The server, a database and a clock are there. Write the queue between the people who bring bundles and the printers that ask for work: who gets what next, for how long, and what happens when nothing is heard.

## What it tests

- Giving one job to one worker, when five ask in the same moment
- A worker that goes silent, and one that comes back too late
- Trying again, but not at once and not for ever
- Keeping all of it when the server itself goes down
