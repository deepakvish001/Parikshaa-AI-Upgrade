## The idea

One update of one document is a single step: nobody comes in between. **Two** updates are two steps, and between them the world may change. So each update carries, in its filter, the condition that makes it right at that very moment.

[[code-tabs]]

## One more

1. *Is there a row? Then count up.* The filter holds `"rows.cls": cls`, and `$` is the row it found.
2. *Is there still no row? Then add one.* On a list, `"rows.cls": { $ne: cls }` means that **no** row has this class. If ten monitors get here together, the first adds the row, and for the other nine the filter no longer fits.
3. *Neither fitted?* Then the day does not exist, or the row came between steps 1 and 2. We look for the day. If it is there, we start again, and now step 1 fits.

## One less

The filter wants the class **and** a number above zero in the same row, so `$elemMatch`. Five take-backs on a 3: three find a number above zero, two find nothing.

Then `$pull` removes the row, but only if it still stands at 0. If somebody pressed "one more" in between, it stands at 1 and stays. That is why the `$pull` names `late: 0` and not only the class. For a moment the row may be seen with 0; when the answer goes out, it is gone.

## Another way

An update may also be a list of stages, a pipeline. With `$cond`, `$map` and `$concatArrays` one single update can say "if the class is in the list, add one, else append a row". It needs no second try, but it is harder to read.

## Common mistakes

- **Find, change in JavaScript, write back.** Ten monitors read the same old rows, and nine presses are lost.
- **`$push` with only the day in the filter.** Ten monitors saw no row, so ten rows appear.
- **The right condition, but no second try.** There is one row, yet the other monitors hear "no such day", and their presses are gone.
- **`$inc` down to 0 and nothing more.** The class stays in the register with nobody late.
- **`upsert: true`.** It makes a new *document*, never a new row in a list. Here it would try to insert the same day again and fail, or create a day nobody asked for.
