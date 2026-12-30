## Two jobs, two files

The service does two very different things. One is a rule: given these rooms and these taken seats, where does this student go? The other is keeping things: tables, requests, the printer. Mixed together, neither can be read. So give the rule a file of its own. It gets plain values and returns a seat or a reason. It knows no table, and you can try it with five lines and no server.

Notice what this rule does **not** do. It takes one student and never moves another. Sometimes a cleverer search would find a seat where this one says no. That is the price, and it is a good trade: anybody can follow the list by hand, and nobody has to learn a new seat at the door.

## One way to seat

Late students, a closed room and the first seating look like three features. They are one: give a seat to everybody who has none. The first time, that is all of them. Late students are just new rows without a seat. Closing a room takes some seats away, and then the same function runs. If you wrote three functions here, the rules would slowly drift apart.

It also gives you calm for free. Who has a seat is never looked at again, so asking twice changes nothing.

## The plan is what is written

Keep the seat with the student, not only in memory. Then a restart is nothing special. The table can guard the plan as well: a `UNIQUE` rule on room and seat means that no mistake above it can put two people on one chair. Closing a room is several changes that belong together, so put them into one transaction. Half a move is worse than none.

## Write first, print later

A slip cannot be called back, and the printer is slow. If you print first and save afterwards, two people who press together both find the students without a seat, and every slip comes twice. Save the seats, then print what was **new**. The second request finds nothing to do and prints nothing.

If the server dies between the two, a slip is missing. A column "slip printed" would show which one.

## A no needs a reason

"No seat" makes the office guess. Is the building full, or would one more room on the ground floor help? The rule knows it at the moment it gives up, so let it say so, and store it beside the student.
