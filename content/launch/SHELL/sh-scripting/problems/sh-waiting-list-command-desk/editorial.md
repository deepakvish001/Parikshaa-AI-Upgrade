## Problem

**How can a script keep an ordered waiting list for every train from commands passed as arguments?**

```text
Input                   Output
4                       12952 2
book,12952,Ravi,Meena   12952 3
book,12952,Ravi,Imran   12952 2
cancel,12952,Meena      Ravi,Imran
show,12952              12952 2
```

The first command puts two names on train `12952`. The second adds only `Imran`, since `Ravi` is there. Cancelling `Meena` leaves two, so `show` prints `Ravi,Imran`, and the report says `12952 2`.

## Understand The Problem

- A command has a different number of names each time.
- The same name on two trains counts twice.
- The report follows the first booking of each train, not its number.

> **Note:** a name with a space must stay one argument.

## Coming Up With The Solution

### Example 1: a name that leaves and returns

Book `Om,Jai` on a train: slots hold `Om`, `Jai`. Cancel `Om`: its slot is blanked and its key removed. Book `Om` again: a new slot at the end. `show` skips the blank slot and prints `Jai,Om`.

**Why this example?** it shows that a return goes to the end of the list.

### Brute force

Keep all bookings in one indexed array and search it from the start for every name. It is correct but does much repeated work.

### Optimal

Save `$1` and `$2`, then `shift 2`, so `"$@"` holds only names. An associative array with the key `train,name` says at once whether the name is listed and in which slot. Two indexed arrays hold the name and train of each slot in booking order. Another associative array holds sizes, and an indexed array `order` gets each train at its first booking.

## Writing The Solution

Read the input, call `handle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q^2) and the extra space is O(q).

Common mistake: printing the report from `"${!known[@]}"`; the keys of an associative array come in no useful order.

**Use an associative array to find things and an indexed array to remember their order.**
