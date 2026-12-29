## Background

A hostel app tells students everything: the water will stop, a parcel is at the gate, the mess has a new menu. Forty messages a day. After a week most students have turned the app off, and then nobody hears that the water will stop.

## Your task

The server is there, and it sends every event the moment it comes. Write the part that thinks first. What is urgent goes at once. The rest waits and goes as one short message a day, at the hour the student chose, and never while they sleep. Nothing may be lost, and nothing may come twice.

## What it tests

- Turning a rule about hours into a moment in time, in India's time
- Keeping what waits, so that a restart changes nothing
- Sending over a line that breaks, or that loses the answer
- Choices that change while something already waits
