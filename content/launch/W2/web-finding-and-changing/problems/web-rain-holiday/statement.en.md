**Write the function `declareHoliday()` in `script.js`** so that the whole class table shows the rain holiday.

Each class of the day is one row, with one element of class `status` that says `On time`.

When `declareHoliday()` is called:

- **every** element with class `status` says `Holiday`,
- the line `#off` says how many classes that was: `Classes off: 6`.

Times and class names stay.

The number of classes is not always 6. When another day is picked, `page.js` swaps the rows and empties `#off`. Your function must be right for the rows there when it is called:

- one class: `Classes off: 1`,
- no class at all: `Classes off: 0`, and no error.

`page.js` calls your function on `Declare a rain holiday`.

**Example.** `Monday` has 6 classes. After the press all 6 say `Holiday`, and `#off` says `Classes off: 6`.
