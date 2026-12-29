// Labs: vishay x level ka grid, aur "Mandi prices" lab ka likha hua hissa. Output labs-run.js me hain.
window.LABS = {
  levels: ['Start', 'Basic', 'Medium', 'Hard', 'Expert'],
  // [vishay, icon, rang, taiyaar sawaal, har level ke track]; track: [naam, [[skill, labs]], pilot?]
  grid: [
    ['Python', 'code-xml', 5, 150, [[['Files and text', [['Read a file line by line', 1]]]], [['Lists and dicts on real data', [['Count and group', 1], ['Sort by two things', 1]]]], [], [], []]],
    ['SQL', 'database', 0, 220, [[], [['Ask a table questions', [['Pick and filter rows', 1], ['Group and count', 1]]]], [['SQL and pandas together', [['Join in SQL, finish in pandas', 1], ['Same answer, two ways', 1]], 1]], [['Windows and ranks', [['Rank inside a group', 1], ['Running totals', 1]]]], []]],
    ['NumPy', 'grid-3x3', 2, 50, [[], [['Arrays instead of loops', [['Shapes and axes', 1], ['Drop the loop', 1]]]], [['An image is an array', [['Crop, flip, blur', 1]]]], [], []]],
    ['pandas', 'table-2', 8, 70, [[['First look at a table', [['Read, look, describe', 1]]]], [['Questions to a table', [['Find rows and fill gaps', 1, 'mandi'], ['Group and compare', 1], ['Words inside a column', 1]], 1]], [['Clean a messy table', [['Duplicates and wrong types', 1], ['Odd values', 1]], 1], ['Dates and time', [['Weeks, months, holidays', 1]]]], [['Join many tables', [['Merge without losing rows', 1], ['Wide and long', 1]]]], []]],
    ['Charts', 'chart-line', 3, 0, [[['Pick the right chart', [['One question, one chart', 1]]]], [['Charts with matplotlib', [['Lines and bars', 1], ['Labels people can read', 1]]]], [], [], []]],
    ['Statistics', 'sigma', 1, 70, [[], [['Mean, spread, surprise', [['Is this value odd?', 1]]]], [['Did the change work?', [['An A/B test, start to end', 1]]]], [], []]],
    ['Machine learning', 'cpu', 4, 227, [[], [], [['First model, honest score', [['Split, train, measure', 1], ['Beat the simple guess', 1]]]], [['Find the leak', [['A score too good to be true', 1]]]], [['Beat the baseline', [['Unseen data, one score', 1]]]]]]
  ],
  nb: {
    id: 'mandi', t: 'Mandi prices', line: 'A year of prices from seven mandis. Find the onion rows, fill the gaps, and say when onions cost the most.', mins: 40,
    learn: ['Pick rows with one or more conditions', 'Fill empty prices without spoiling the rest', 'Turn a year of rows into one line on a chart'],
    cols: [['date', 'Day of sale'], ['mandi', 'Market name'], ['state', 'State the mandi is in'], ['crop', 'Onion, Tomato, Potato or Garlic'], ['price', 'Rupees for 100 kg. Some are empty'], ['arrivals', 'Quintals that came in that day']],
    parts: [['Find the rows', ['a1', 'a2', 'a3', 'a4', 'a5']], ['Fill the gaps', ['a6', 'a7']], ['What the year says', ['a8', 'a9', 'a10']]],
    acts: {
      a1: { t: 'Keep only the onions', v: 'onion', q: 'Keep every row where the crop is Onion. All six columns stay.', h: ['A comparison on a column gives True or False for each row.', 'Put that comparison inside `df[ ]` to keep the True rows.', 'The shape is `df[df["crop"] == "..."]`. Capital letters matter.'] },
      a2: { t: 'Two states', v: 'two', need: ['a1'], q: 'From `onion`, keep the rows from Maharashtra and Karnataka.', h: ['One row has one state, so ask: is it in this list?', 'Look at `isin`.', '`onion["state"].isin([...])` gives True for any name in the list.'] },
      a3: { t: 'Three columns', v: 'short', need: ['a1', 'a2'], q: 'From `two`, keep only date, mandi and price, in that order.', h: ['One name gives one column. For more, give a list.', 'The list goes inside the brackets, so you see two pairs.', '`two[["date", ...]]`'] },
      a4: { t: 'High price, low supply', v: 'high', need: ['a1'], q: 'From `onion`, keep the rows with price above 3000 and arrivals below 200.', h: ['You need both conditions to be true.', 'pandas uses `&` here, not the word and.', 'Put each condition in its own round brackets, then join them with `&`.'] },
      a5: { t: 'The highest of them', k: 'num', need: ['a1', 'a4'], q: 'What is the highest price in `high`?', h: ['A column can tell you its biggest value.', 'Take the price column first.', '`high["price"].max()`'] },
      a6: { t: 'How many gaps?', k: 'mcq', q: 'How many rows of `df` have no price?', o: ['0', '120', '464', '4,772'], a: 2, no: 'Look at price in `df.info()`: how many are not empty?', h: ['`isna()` marks the empty ones.', 'True counts as 1, so you can add them up.', '`df["price"].isna().sum()`'] },
      a7: { t: 'Fill them fairly', v: 'clean', q: 'Copy `df` to `clean`. Fill each empty price with the average price of the same crop in the same mandi.', h: ['Garlic costs far more than onion, so one average for all is wrong.', 'Group by mandi and crop, then take the mean of price.', '`transform("mean")` gives one value for every row, ready for `fillna`.'] },
      a8: { t: 'One price a month', v: 'monthly', need: ['a7'], q: 'From `clean`, take the onions. Make the average price for each month, 1 to 12.', h: ['First only the onions, then group.', 'The month number is in `["date"].dt.month`.', 'Group by the month, take price, then `mean()`.'] },
      a9: { t: 'When do onions cost the most?', k: 'mcq', need: ['a7', 'a8'], q: 'Run the chart cell, then read it.', o: ['April', 'August', 'November', 'December'], a: 2, no: 'Find the top of the line, then look straight down.', h: ['Run the chart cell first.', 'The months are on the bottom line.', 'It comes after October.'] },
      a10: { t: 'Why not one average?', k: 'mcq', q: 'Why did we fill each gap with its own crop and mandi, and not one average for the whole table?', o: ['It runs faster', 'Garlic and onion prices are far apart, so one average would be wrong for both', 'pandas cannot take the mean of a full column', 'It leaves fewer rows'], a: 1, no: 'Think of a garlic row that gets the average of every crop.', h: ['Look at the prices of garlic and onion.', 'The average of all crops is about ₹2,371.', 'An empty onion price in January would jump by more than ₹500.'] }
    },
    cells: [
      { md: ['The data', '12,000 sales, one in each row. Look at it before you change it.'] },
      { id: 'g1', c: 'import pandas as pd\n\ndf = pd.read_csv("mandi.csv", parse_dates=["date"])' }, { id: 'g2', c: 'df.head()' }, { id: 'g3', c: 'df.info()' },
      { md: ['Find the rows', 'Keep what you need and leave the rest.'] },
      { id: 'a1' }, { id: 'a2' }, { id: 'a3' }, { id: 'a4' }, { id: 'a5' },
      { md: ['Fill the gaps', 'Some prices were never written down.'] },
      { id: 'a6' }, { id: 'a7' },
      { md: ['What the year says', 'From 12,000 rows to one line.'] },
      { id: 'a8' }, { id: 'c1', c: 'monthly.plot(title="Onion, average price in each month")' }
    ]
  }
};
