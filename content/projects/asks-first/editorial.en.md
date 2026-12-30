## A pause is data

It is tempting to let the function wait for the person. But a waiting function lives in memory. Somebody restarts the server during lunch, and the task is gone.

So do not wait: stop. Write down everything that is needed to go on, and answer the request. For this agent that is little, because the model remembers nothing: the whole state is the list of messages. When the yes comes, read the list, add one result, and call the same loop again. The loop that starts a task and the loop that goes on with it are one piece of code.

## The person said yes to these words

A yes is not "go ahead with the task". It is a yes to one tool with these arguments. So save the arguments and run those. If you ask the model again to get the call back, it may name another sum, and the person has allowed something they never saw. For the same reason a yes is not a pass for the rest of the task. The second payment needs a second look.

## Let the row decide

Two people open the same page and both press. Looking first and writing later lets both through. Turn it round: one `UPDATE` that changes the row only while it is open and in time. The database runs one after the other, and the number of changed rows tells you whether you were first. Only the first may run the tool. The time limit stands in the same statement, so nothing can slip between the two questions.

## Who may say "approved"?

The letter says it, and then the model repeats it, with a neat field in its call. Both are text from outside. Treat them as wishes. The one place where a yes can come from is the request of a person, and the one place that knows what is dangerous is your list of tools. A model that can be talked into anything is then no danger: it can only ask.

## What is still open

The answer is written before the tool runs. If the server dies between the two, the task stays at `working` and the money was maybe sent, maybe not. The other order would be worse: money sent, and an approval that still looks open. To close the gap give each payment a key, here the approval's id, and let the bank refuse a second one with the same key. Then a task that is stuck can be tried again safely.
