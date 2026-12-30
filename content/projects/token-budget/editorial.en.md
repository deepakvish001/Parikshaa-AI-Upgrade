## You learn the price too late

A model tells you what a call cost when the call is over. By then the money is gone. So a budget cannot be kept with the real cost alone. Before the call you know only a limit: the question has so many tokens, and the answer has at most so many. That worst case is what must fit.

Booking the worst case for good would be unfair. A team would pay for forty tokens and read ten. So there are two steps, as with a deposit at a hotel: hold the worst case, then take the real cost and give the rest back.

## The hold is what stops the crowd

Without it the gate looks at what was spent, asks the model, and books afterwards. Between the look and the booking lies a slow call. Ten questions in one moment all see a whole budget, and all go through. Each look was true, and the sum is wrong.

The hold closes this gap because it is written **before** the wait. In Node nothing comes between two lines without an `await`. In Python two threads can meet anywhere, so the look and the hold stand together under a lock. The model is never asked under that lock, or all teams would stand in one queue.

## Every way out gives it back

A hold has to end on every path. The usual bug is the error path: the model is overloaded, the function leaves early, and the hold stays. Nobody notices at first. After twenty failures a team is refused though it has spent nothing. When you take something for a while, write the giving back in the same moment.

## The cheapest call is none

The same question often comes twice, because a page was loaded again or a friend asked too. Look in the cache before the budget: a known answer is free, so an empty budget is no reason to refuse it. Keep it by team. One team's question may hold names or marks, and another team should not see what came of it.

## Whose midnight?

The machine counts in UTC, and there the day turns at 5:30 in the morning in India. A budget that comes back at breakfast looks like a bug to everybody. Move the time by the offset first, then take the date. And let a call keep the page of the day it began on, so that it does not take money from tomorrow.
