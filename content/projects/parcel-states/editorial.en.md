## Two times, not one

Every scan has two times: when it was made, and when you heard of it. As long as the network is good they agree, and the mistake sleeps. Then a van leaves the tunnel and sends three old scans after the new one. A page that shows the last message says "at the hub" for a parcel that stands on somebody's table.

So order by the time of the thing itself. Your own time decides only a tie.

## Do not decide at the door

The first idea is to check each scan when it comes in: may it follow the state we have? With late scans that question has no answer yet. "Out for delivery" after "booked" looks wrong at ten o'clock. At eleven the two scans between them arrive, and it was right all along. If you threw it away, it is gone.

Keep what was said, and work out what it means when somebody asks. The scans are facts and never change. The state is only what follows from them, so it can be worked out again at any time. Then a late scan needs no special case: it stands in its place, and the whole road is walked once more.

## A table, not a heap of conditions

The walk has one question: is this state in the list of what may follow? The answer for all states stands in the table. When the office adds "held at customs", one line of the table changes and your code does not.

A refused scan must not move the parcel. If it did, one wrong tap on a scanner would make every later scan look wrong too.

## Make the second time harmless

A scanner that hears no answer sends again. You could look for the scan first and write only if it is missing. But between the look and the writing the second one comes in, finds nothing, and writes too. A list of seen ids in memory closes that gap and is empty after a restart.

It is easier to let it be written twice and count it once when reading. Nobody has to win a race, and no lock is needed.

## What it costs

Each page reads all scans of its parcel. A parcel has ten or twenty, so that is cheap. For something with a million events you would keep the worked out state beside them.
