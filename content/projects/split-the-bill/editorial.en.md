## The paisa that is left over

100 rupees among three is 33.33 each, and one paisa belongs to nobody. If you round each part on its own, the parts make 99.99 or, with other numbers, a paisa too much. After fifty expenses the balances do not add up to 0, and nobody can say why.

So give the rounding a rule of its own. Round everybody **down**, look what is missing, and hand it out paisa by paisa. Who gets it matters little. That it is always the same people matters a lot, because an expense that is saved again must give the same parts. An equal split needs no code of its own: it is a split by shares where everybody has one.

## Store what happened, work out what it means

It is tempting to keep a balance for each member and add to it with every expense. Then a change has to take back the old expense and put in the new one, and a delete has to undo it once and never twice. Each of these is a place to lose money.

Store the expenses and their parts. A balance is a sum over them. A changed expense has other parts, a deleted one has none, and there is nothing to undo. A payment fits in the same tables: one person paid, and another owes all of it.

The parts themselves are stored, though they could be worked out from the shares. They are what was agreed on that day. If `among` meant "everybody" and somebody leaves later, the old split must not move.

## Few payments, not the fewest

Largest debt to largest claim, again and again. Each payment brings at least one person to 0, so `n` people need at most `n` - 1 payments. The very fewest is another matter: for that you must find groups of people whose balances cancel out, and that gets slow very fast. A clear rule that everybody can follow beats a perfect one that nobody can check.

## Someone who left

Leaving at 0 looks safe. But the balance is a sum over old expenses, and an old expense can still be changed. Then someone owes money again who is no longer on the list, and the rest does not add up to 0. Either they may not leave, or those expenses are closed. Here they are closed, and the check stands in the **same** transaction as the change.
