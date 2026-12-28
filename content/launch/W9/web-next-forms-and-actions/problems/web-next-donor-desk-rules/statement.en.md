A donor must be fit to give blood, so the camp has rules. The desk's form on `/` knows them: its fields have `min`, `max` and `required`. But the old tablet at the gate has a form of its own on `/tablet`. That form checks nothing, and it calls the same action. Yesterday a boy of 17 was on the list.

Finish `putOnList` in `app/actions.ts`, so that only a donor who fits is put on the list, **whichever form is sent**:

- **Name:** not empty. Spaces at both ends are cut off, and a name of only spaces is empty.
- **Age:** a whole number from 18 to 65. Both 18 and 65 are allowed.
- **Weight:** 45 or more. It may have a decimal point, such as `72.5`.

If one of the three is wrong or missing, or is not a number where a number is needed, nothing is added. No message is asked for in this problem.

**Example.** On `/tablet`, `Rohan Das` with the age `17` and the weight `60` changes nothing: the list on `/` still has only `Meher Irani, 34 years, 58 kg`. On `/`, `Joseph Kurian` with `41` and `72.5` adds the line `Joseph Kurian, 41 years, 72.5 kg`.
