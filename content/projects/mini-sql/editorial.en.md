## Pieces first, then the tree

Cutting the text at spaces works for the first query and fails at the second: `city='New Delhi'` has a space inside a text and none around the sign. So read in two steps. The first goes through the letters once and makes tokens: a word, a number, a text, a sign, each with its place. The second never looks at a letter again.

Because each token knows where it began, every later error can say so for free. If you look for the place afterwards, by searching the query for the bad word, you find the wrong one as soon as a word stands there twice.

## One method for each line of the grammar

The grammar has three lines for conditions, and that is not decoration. An `OR` is made of `AND`s, an `AND` is made of tests, and a test may be a whole condition in brackets. Write one method for each and let them call each other. Then `a OR b AND c` becomes `a OR (b AND c)` without a rule about who comes first, since the shape of the calls already says it. This is called **recursive descent**, and brackets of any depth come with it.

A quicker way would be to turn the query into code and let the language run it. Then whoever may ask a question may also run a program on your server. A parser accepts what the grammar allows and nothing else.

## NULL means we do not know

Is an unknown mark different from 67? We cannot say, so the row is not in the answer. It is not in the answer to `= 67` either. That is why the two halves of a table do not always make the whole. In the code it is one line, but it must stand before every comparison.

## Every line comes from a list of rows

Plain rows, groups and one sum over all seem to be three programs. They become one if you see each line of the answer as made from a **list** of rows: a list of one, a group, or everything. `COUNT` of an empty table is then 0 without a special case, because there is one list and it is empty. With `GROUP BY` there are no lists at all, and so no lines.

Then the order of the work: filter, group, sort, cut, and only at the end pick the columns. Pick them earlier and you cannot sort by one that is not shown.
