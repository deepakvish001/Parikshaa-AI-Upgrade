## Start from the complaint

Each complaint names something you can do yourself: put in 8.20, tap twice, change a price, open a new page. Do it, see it go wrong, and only then read the code. A bug you can make happen is half mended, and the same steps tell you afterwards that it is gone.

## 8.20 is not 8.20

A computer keeps a floating number in halves, quarters, eighths. 8.20 does not fit, so it keeps the nearest one it has. Times 100 that is 819.9999999999999, and the old code cut off everything after the point: 819. Over a day of small sums that is the missing rupee. Round to the **nearest** whole paisa, once, on the way in. After that everything is whole numbers, and whole numbers are exact.

Rounding to whole rupees would hide the error and lose the 50 paise of every samosa. Rounding only when you show the balance is too late: a comparison has already gone wrong.

## A look goes stale while you wait

The old code looked for the tap, looked at the balance, waited for the printer, and then took the money. In that wait the second tap comes in and sees the same old picture. That one mistake made two complaints: the double thali and the balance below zero. Put the slow line first and let the looks and the changes stand together after it. In Python add a lock around them, because threads can switch between any two lines.

Mending the tap alone is not enough. Two different taps with money for one thali go the same way.

## Write down what was, ask only what is

The sale already knew what was paid. The refund asked the menu, and the menu knows only today. Whenever a thing has a price at a moment, keep that price with the thing.

## Nothing is an answer too

A list with nothing in it is not a missing list. The old code left early when there were no sales, perhaps because a sum of nothing once crashed. Give the sum a zero to begin with, and the special case goes away by itself.
