## The idea

You do not have to read the list, change it and write it back. An update can say what should happen to the list, and the database does it in one step.

[[code-tabs]]

## One operator for each job

- **`$addToSet`** adds an element only if it is not there yet. With `$each` it goes through your list and does this for every name.
- **`$pull`** takes out every element that is equal to the value.
- **`$pop`** takes away one element from an end: `1` is the last, `-1` is the first.

One word about the order. `$addToSet` puts what is new after what is there. But the MongoDB manual does not promise in which order several new elements come, so the statement leaves it open. When that order matters, add the names one by one.

## Common mistakes

- **`$push`** adds without looking. After the second click, `Rice Mill` is on the route twice.
- **`$addToSet: { stops: stops }`** without `$each` adds one element, and that element is your whole list: `["School", ["Fish Market", "Lake View"]]`.
- **`$pop` the wrong way round.** Think of the places in a list: they grow to the right, so plus is the right end.
- **`modifiedCount` for the 404.** When every stop is there already, nothing is modified, but the route exists. `matchedCount` says whether it was found.
- **Read, change in JavaScript, `$set`.** It works for one person. When two people save at the same moment, both start from the old list, and the second one writes over the work of the first.
