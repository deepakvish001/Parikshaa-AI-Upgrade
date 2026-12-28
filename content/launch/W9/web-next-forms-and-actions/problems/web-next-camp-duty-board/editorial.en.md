## A guess on top of the truth

The server's list comes in as `duties`. `useOptimistic(duties, change)` gives a second list to draw: the server's, with all the changes that are still on their way put on top. When the action ends, React drops the guess and draws `duties` again. By then the action has brought the new list. So there are two happy ends and no code for either:

- it went well: the new list says the same as the guess, and only ` (saving…)` goes;
- it was refused: the new list says what is true now, `3 of 3`.

With a copy in `useState` you must take the change back yourself. If you put back a picture of the whole board, you also undo a second change that was made meanwhile. If you forget it, the page lies.

## A button instead of a form

A form's `action` runs in a transition by itself. An action called in `onClick` does not. `startTransition(async () => …)` tells React where the work begins and ends, and the guess holds exactly that long.

A state set after an `await` is no longer part of that transition, so `setProblem` gets a `startTransition` of its own. Then the message and the true row come together.

[[code-tabs]]

## When to use it

For changes that nearly always go well: a like, a tick, a place in a list. Not for a payment: there people should see that you wait for the answer.
