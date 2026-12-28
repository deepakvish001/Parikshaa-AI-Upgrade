It has rained all night and the road to Hilltop School is under water. The head teacher presses `Declare a rain holiday`, the sky on the page turns grey, but every class still says `On time`. **Write the function `declareHoliday()` in `script.js`** so that the whole table tells the truth.

Each class of the day is one row of the table. In each row there is one element with the class `status`, and it says `On time`.

When `declareHoliday()` is called:

- **every** element with the class `status` says `Holiday`,
- the line `#off` says how many classes that were, for example `Classes off: 6`.

The times and the names of the classes stay as they are.

The number of classes is not always 6. When someone picks another day, `page.js` takes the old rows out of the table, puts new ones in and empties `#off`. Your function must be right for whichever rows are there when it is called:

- a day with one class: `Classes off: 1`,
- a day with no class at all: `Classes off: 0`, and no error.

`page.js` calls your function when someone presses `Declare a rain holiday`.

**Example.** On `Monday` there are 6 classes. After the press all 6 say `Holiday`, and `#off` says `Classes off: 6`.
