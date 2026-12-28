## The idea

A filter on a field that holds a list looks **into** the list. So three questions need three short filters, and no loop.

[[code-tabs]]

## The three filters

- **`{ clubs: club }`**: one text beside a field that holds a list. MongoDB takes the document when any element of the list is equal to it. It is the same filter as for a plain field.
- **`{ clubs: { $all: clubs } }`**: every name you give must be somewhere in the list. The order is free, and other names do no harm.
- **`{ clubs: { $size: n } }`**: the list has exactly `n` elements. For `0` it finds the empty lists.

## Common mistakes

- **`{ clubs: ["Chess", "Kho-kho"] }`**. Now a whole list stands beside the field, so the whole list is compared: the same names, the same order, nothing more. Tashi Namgyal is found, Gurpreet Sandhu is not.
- **`$in` for `$all`**. `$in` means "at least one of these". It answers the question "Chess or Kho-kho", and Meenakshi Iyer, who only plays chess, comes too.
- **`"clubs.0": club`**. A number in the path is a place in the list. This finds only those who joined that club first.
- **`"clubs.2": { $exists: true }` for "in 3 clubs"**. There is a third club, so this means 3 **or more**. That is a useful filter, because `$size` takes only one exact number and no `$gte`. But it answers another question.
