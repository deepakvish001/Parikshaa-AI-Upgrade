## Write down the line, not the seats

The first design most people think of gives each booking a `state`: booked or waiting. Then every cancel must find who moves up, change their rows, and count the free seats again. Forget one of these in one place and the tables no longer agree with each other.

Look at the rules again. Nobody overtakes, and whoever comes new stands behind. So the people with a seat are always the front part of one line, in the order they came. Where that part ends can be worked out: go down the line, add up the parties, and stop at the first one that does not fit. Store the line alone. A cancel is then one deleted row, and the others move up because the sum is a different one now.

What can be worked out from other rows should not be stored a second time, unless reading it has become too slow. Two copies of one truth need care for ever.

## The strict rule is the kind one

With 1 free seat and a party of 3 at the front, it looks wasteful to leave the seat empty. But if small parties may pass, a student with two guests can stand in front all day and never get in. The strict line also has a surprise in it: when that party of 3 gives up, others behind it get seats, although nobody with a seat has left. If you only look for people to move when a **booked** one cancels, you miss them.

## Let the table say no

"Is there a booking already? No, so add one" is two steps, and between them lies a slow question to the warden's register. Two taps both hear no. A `UNIQUE` rule on meal and student makes the second write fail by itself, and you only read how many rows changed. Ask the register first, then write, and only then look where the student stands.

## Edges are part of the design

Booking closes **at** the cutoff, so that very moment is too late. A party that is larger than the whole meal would stand in front for ever and block everyone, so it is refused at the door. Such cases are cheap to think of on paper, and expensive on biryani day.
