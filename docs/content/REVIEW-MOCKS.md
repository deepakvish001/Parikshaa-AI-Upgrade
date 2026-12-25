# Second reading of the company-style mocks (25 Dec 2026)

117 of the 152 problems read by five reviewers who also ran their doubts. The two blockers are fixed (dosa-counter-turn-by-turn-gap, help-desk-token-service's starters). Open:

## partner-wallet-minimum-guarantee (important)

The core demand of this L3 1700 problem ('every command must be fast, even when FLOOR and BONUS touch a very large number of wallets') is not enforced. A plain C++ solution keeps a dense array of balances and loops over all open wallets on every BONUS, FLOOR and TOTAL. Built with the judge's flags (g++ -O2), it gives the right answer on all 12 random_large and anti tests. The worst test took about 0.35 to 0.47 s of CPU against a 1 s limit. q = 5*10^4 means at most about 25000 x 25000 simple array steps, which the compiler vectorises. The only TLE wrong solution uses a heap, which is slower than this naive loop, so the validator never saw the gap.

**Fix:** Raise q to at least 10^5, better 2*10^5 (and the id limit with it if needed). Rebuild the 'climb', 'climbbonus' and 'huge' tests at that size and re-time the Python reference. Add a C++ wrong solution 'plain array loop for BONUS and FLOOR' with expect TLE.

## hill-town-roads-climb-up-slide-down (important)

The editorial's Example 1 (English and Hinglish) is impossible under the statement's rules. It says junction 2 can be reached 'at time 2 on level 1, or at time 8 on level 8' and concludes 9 beats 10. She starts at level 0 and w >= 1, so being at junction 2 on level 8 costs at least 8 + 1 = 9. The second way is then 9 + 0 + 1 = 10, a tie. The hidden edge test '3 3 / 1 2 1 1 / 1 2 8 1 / 2 3 8 1', noted 'the later arrival on a higher level wins', has the same fault. Both ways cost 10 there, and wrong-one-time-per-junction also prints 10, so the test does not check what its note says.

**Fix:** Give the level 1 road w = 3 in both places. The input '3 3 / 1 2 1 3 / 1 2 8 1 / 2 3 8 1' gives 10 from the reference and 12 from wrong-one-time-per-junction (I ran both). Rewrite the example as: time 4 on level 1, or time 9 on level 8; 4 + 7 + 1 = 12 against 9 + 0 + 1 = 10. Make the same change in editorial.hg.md.

## hill-town-roads-climb-up-slide-down (important)

The chain of helper edges between neighbouring levels is the L3 idea, but it is not needed in C++. A Dijkstra over (junction, level) that tries every road of the junction from every state is the listed TLE wrong solution, which exists only in Python. In C++ -O2 it is correct on all 16 random_large and anti tests. The worst one (hub, seed 41) took about 0.37 to 0.75 s of CPU against a 1 s limit on a busy machine.

**Fix:** Raise m (and n) to 10^5 or as far as the Python reference allows, with a hub test of that size. At 5*10^4 roads the quadratic work is already 4 times larger. Add a C++ version of wrong-every-road-from-every-state with expect TLE.

## loop-bus-change-company-rides (important)

The key observation is that a stop needs at most two arrivals with different companies. It can be skipped in C++. A BFS that keeps every (stop, company) state and rescans all routes of the stop for each one is the listed TLE wrong solution, which exists only in Python. In C++ -O2 it is correct on all 14 random_large and anti tests. The worst one (hub, seed 42) took about 0.85 s of CPU against a 1 s limit, so the verdict depends on how fast the judge machine is.

**Fix:** Raise m and the sum of len (for example m = 60000 and sum of len = 120000) with a hub test where about 60000 companies reach one busy stop. Raise the limit on c with it, since it is 30000 now. Add a C++ version of wrong-every-company-state with expect TLE.

## site-radios-pairs-that-talk (minor)

This is the hardest problem of the set (L3 1900), but the all-pairs loop is only about 2 times too slow in C++. With plain -O2 it takes about 1.9 s of CPU on the n = 60000 tests, so it fails. With two common pragma lines (O3 and avx2) the same loop takes about 0.35 s and gives the reference's answers on the two tests I compared (seeds 33 and 41). The only TLE wrong solution is in Python.

**Fix:** Raise n to 150000 or 200000 if test size and the Python reference allow it. Add the all-pairs loop with the pragmas as a C++ wrong solution with expect TLE.

## shop-rate-board-personal-undo (minor)

The quadratic solution (one list of active changes, searched from the end for every command) is listed as TLE only in Python. In C++ -O2 it is correct on all 11 random_large and anti tests and takes at most 0.11 s against a 1 s limit. Neither the statement nor the item says that speed is asked for. C and C++ learners pass without the per-item chain and per-clerk stacks that the editorial teaches.

**Fix:** Raise q to about 2*10^5 with the 'scan' test at that size, or accept that this slot tests design and correctness only and say so in the item. If speed matters, add a C++ scan as a wrong solution with expect TLE.

## repair-visits-on-scanner-log (minor)

Editorial Example 1 (English and Hinglish) says of the log 1111100: 'Start at parcel 2 and the run inside has 3 failures ... The stretch 11100 has length 5'. Counting parcels from 1, a stretch from parcel 2 holds 4 failures and has length 6. The stretch 11100 starts at the third parcel. The sentence is right only with 0-based numbering, which is never mentioned.

**Fix:** Write 'Start at the third parcel' (Hinglish: 'Teesre parcel se shuru karo').

## exam-cloakroom-token-shelf (important)

The tests do not need the heap, which is the whole L3 (1700) idea. I wrote a store with no ordering structure: a hash map plus a plain array, scanned only at COUNT and at a PUT into a full room. In C++ it gives correct output on all 12 large tests in at most 0.06 s user time (limit 1 s). The cause is the tests. The 'renew' tests have 0 evictions. The 'full' tests have only 791, 863 and 16 evictions, because the fill is 18750 (18000 in the third) bags for C = 20000. The 'mixed' tests with C of 50 or 1000 also have 0 evictions. The listed TLE solution is caught only because it is Python and scans on every command.

**Fix:** In the 'full' anti, set C to the fill size so that every later PUT evicts. Raise q to about 5*10^4 and use short numbers to stay under 900 KB. With C = 25000 and 25000 evictions my C++ scan rose to 0.72 s user time. That is still under 1 s, so it stops Python and Java scans but not a tight C++ one; use the largest q the file size allows. Also make 'renew' tests evict after the GETs, with C at most the fill.

## chilling-centre-on-hill-road (important)

This is the last and hardest problem of mock 3 (L3, 1800, two heaps), but the plain O(q^2) idea passes every large test in C++. I kept a sorted array with insertion, scanned for the split and re-added the cost after each farm. Its output is correct on all 12 tests, with 0.21 to 0.50 s user time against the 1 s limit. q = 30000 is too small, and the only TLE solution is in Python.

**Fix:** Raise q to 10^5 and shrink the output so files stay under 900 KB: x up to 10^5, print only the best point per farm, and give the total of all daily costs once at the end. At q = 10^5 the same C++ scan took 4.2 s user time.

## poles-above-flood-on-hill (important)

Binary search is not needed in C++. For every level I walked from the left end to the first dry pole and from the right end to the last one. That took 0.26 to 0.79 s user time on all 10 large tests, under the 1 s limit. In the 'deep' anti, one third of the levels are 0 (instant) and only one third are just under the peak.

**Fix:** Add anti tests with a peak in the middle, n = 80000, and every level equal to peak - 1 or a few below, so each query walks nearly the whole road. On such a test the same scan took 0.85 s user and 1.1 s wall time. Raise q as far as the 900 KB limit allows to get clear room.

## hostel-laundry-bag-line (important)

The slot asks for a hash map with order kept, but searching a plain array on every event passes in C++ on all 10 large tests with 0.20 s user time at most (limit 1 s). With n = 50000 and 25000 bags the quadratic idea is not punished, and the only TLE solution is in Python.

**Fix:** Raise n to about 10^5 with small student ids (up to 10^5) to stay under the file limit. Make the anti build at least 50000 bags first, then spend the other events on students near the back of the line, so that every event searches far.

## garland-reads-same-both-ways (minor)

8 of the 10 large tests have the answer -1. The other two are 'same' (answer 0) and 'cycle' (answer 667). The 'near' and 'spoiled' generators change neighbouring places often enough that n = 2000 is never solvable, so no large test has an irregular garland with a real minimum. Small tests do cover correctness: a greedy that always pairs equal ends fails 2 of them. The note on the hidden output_edge test `abcde` says 'largest number of pulls', but its answer is -1.

**Fix:** Add a large generator that starts from a random palindrome of about 1400 letters and inserts single random beads, never two next to each other. The answer is then possible and not trivial. Use it for 3 or 4 of the large tests, and correct the note on `abcde`.

## exam-cloakroom-token-shelf (minor)

The tie rule is not fully stated. Bags with the same end time are ordered by who was 'used longest ago', but the time t can repeat, so two bags may both have been last used at the same second. The reference breaks this by the order of the commands. Two hidden edge tests and many 'ties' tests depend on it, and neither the statement nor `ties` says it.

**Fix:** Add to the statement: "If two bags were last used at the same time t, the one whose command came earlier was used longer ago." Put it in `ties` and in the Hinglish text too.

## hill-pipeline-longest-rising-route (minor)

'Up' and 'down' are used in two senses in one paragraph. A route is gentle when 'every step goes up', yet the route 'may go from a tank up to the parent side and then down again'. The first is about height, the second about the tree, and the statement never says so. Read literally, a turning route breaks the gentle rule; only sample 1 clears it up. The Hinglish text has the same problem.

**Fix:** Say "every step goes to a tank whose height is greater by at least 1 and at most d". For the shape say "the route may first move towards the root and then away from it; only the heights must keep rising".

## share-limit-ledger-replay (important)

The constraints are too small for the intended idea. A plain C++ loop per replay (x = min(L, max(0, x + v)) for l..r, O(n*q), compiled with -O2) gives correct output on all 12 random_large and anti tests in 0.38-0.72 s of CPU, against a 1 s limit (measured on a loaded machine). The only TLE solution is in Python. So the L3 1700 problem that closes Goldman mock 3 falls to a five-line loop and becomes easier than the grid BFS before it.

**Fix:** Raise n to about 8*10^4 and keep q at 2*10^4, with small order values (such as +-1000) in the largest tests so the input stays under 900 KB. Measured on such a test (803 KB): C++ loop 1.98 s, Python reference 0.18 s, C++ reference 0.01 s. Update the constraints, validator and gen, and add the plain loop in C++ as a TLE wrong solution.

## settings-store-restore-and-expiry (important)

The naive walk back passes in C++. For each GET or COUNT it follows parent links through the earlier SETs, with a stamp array for keys already seen. It is correct on all 12 large tests, worst case 0.51 s against 1 s. The version tree with undo and the Fenwick tree is therefore not needed for this L3 slot. The same walk with an unordered_set does time out (4.6 s and more), so the result depends on a constant factor. The TLE solution is Python only.

**Fix:** Raise q to 6*10^4: SET k v 1000000 with a small k for the first half, COUNT for the second half. Measured (796 KB input): C++ walk 3.03 s, Python reference 0.11 s. Add the stamp-array walk in C++ as a TLE wrong solution.

## badminton-courts-patience-and-mopping (important)

Scanning every court for every group (O(n*k)) in C++ is correct on all 11 large tests, worst case 0.26 s against 1 s. The two heaps that the slot and the hints are about are not needed. The TLE solution is Python only.

**Fix:** Raise n and k and use short numbers so the input stays small. With n = 6*10^4, k = 4.5*10^4, c = 0 and all groups at minute 1 (841 KB), the C++ scan already takes 1.08 s and the Python reference 0.13 s. With k = n = 6*10^4 or slightly more, it goes clearly over the limit. Add the scan in C++ as a TLE wrong solution.

## packing-robots-battery-swap-power (important)

A wrong solution passes every test. In the C++ reference, replace made[i] = min(count, m) with made[i] = count. The sum of parcels can then overflow 64 bits, yet all 40 tests still pass. It fails on a valid input: n = s = 30000, m = 10^9, first robot (10^6, 1, 10^6), the other 29999 robots (1, 10^6, 0). The right answer is 33335 and this version prints 1229823932391220.

**Fix:** Add that input as an edge or anti test, and add the uncapped sum in C++ as a WA wrong solution.

## canteen-poll-latest-ballot-ranking (important)

It shares its idea with office-drive-heaviest-labels, from the same company (mock 1 slot 1 and mock 2 slot 1). In both, a later record with the same id or student fully replaces the older one, an empty record (size 0, or 0 dishes) removes it, up to 3 labels or dishes per live record are totalled in a map, and the result is sorted by a chain of tie rules. Only the time stamp for the tie is new here. The brief says no two problems of a company may share an idea.

**Fix:** Change the rule in office-drive-heaviest-labels. For example, drop replace and delete, and give each file one nested label such as a/b/c whose size counts under every prefix, with the top k taken by those totals. Keep the changing ballots for the canteen poll.

## payment-blocks-never-equal-neighbours (minor)

The memory limit is tight for correct Python. The Python reference peaks at 218 MB of the 256 MB limit on n = 3000, lo = 1, hi = 3000. The same O(n^2) DP with one more n x n table of prefix sums, a natural way to write 'all lengths except this one', gets a MemoryError under a 256 MB address-space limit, although it gives the right answer on a small case.

**Fix:** Set memory_mb to 512, or lower n to about 2000 and check that the C++ O(n^3) version still times out (it took 4.2-4.7 s at n = 3000).

## cricket-net-holds-and-waitlist (minor)

The bump rule says to take the hold that began last, but does not say what happens when two holds of the same priority began in the same minute. The expiry rule does define its tie (the hold that began to be held first). The tests depend on it: a brute that breaks this tie the other way fails 3 of the 37 tests I ran (one edge, two random_small).

**Fix:** Add to rule 2 and to the ties text: if two holds began at the same minute, bump the one that became HELD later in the order of events.

## office-drive-heaviest-labels (minor)

The map from id to latest record is the only speed point of the problem, and C++ does not need it. A linear search through the list of ids for each record is correct on all 5 anti tests in at most 0.08 s against 1 s, because n is only 20000. The matching TLE solution is Python only.

**Fix:** Raise n to 5*10^4 or more, if the input stays under 900 KB, or accept that this slot tests only the rules.

## one-way-ring-auto-booking (important)

No hidden test makes an auto's earnings pass 32 bits, although the constraints allow it. I replaced every `long long` with `int` in reference.cpp and it passed all tests of the item. On a legal input (S=1000000, K=1, W=1000000, 980 back-to-back long rides) the five references print `980 6860001960`, while the int version prints `980 -1729932632`. The kinds `far` and `big` jump straight to time 10^9, so each auto gets only one or two rides; the largest money in the tests I looked at was about 14 million. An overflowing solution is therefore accepted, and the statement gives no hint about size.

**Fix:** Add a generator kind with S=10^6, K=1 (or 2), W=10^6, times stepping by about 10^6+1, alternating rides such as 1000000->999999 and 999999->999998 (each ride 999999 links), at least 400 accepted rides, then EARN and one more booking. Add a wrong solution with 32-bit earnings, and state in the rules that earnings can be larger than 32 bits.

## one-way-ring-auto-booking (important)

This is too close to the widely circulated 'call taxi booking' console exercise that is linked with this very company. The core rules are the same: give the ride to the nearest free taxi, break a tie by the lowest earnings, charge a flat fare for the first few units plus a fixed amount per further unit, and reject if no taxi is free. Only the one-way ring and the limit W are new. The brief says never to reword or hint at a real question of the company. I judged this from general knowledge, not from a source check.

**Fix:** Keep the ring and the command format but change the decision and the fare. For example: a busy auto may also be booked and starts after its drop; choose the earliest pickup minute, then the auto that has been idle longest, then the number. Price by something other than base plus per-link, for example a fare that depends on whether the ride passes stop 1. Then drop the 'smallest earnings' tie rule.

## night-bus-two-waiting-lines (important)

The limits are too small for the intended idea (a Fenwick tree, k-th waiting id, L3 1600, last problem of the mock). A plain C++ solution with two vectors, `std::find` for a place and `erase` for a cancel, gives correct output on every test and needs at most 0.11 s of the 1 s limit. The only TLE wrong solution is in Python, so the item looks harder than it is: in C++ the O(q^2) method that the item calls 'brute' passes.

**Fix:** Raise q to about 2*10^5 and make the `long` tests heavy: about half BOOK, then mostly STATUS of late ids with many CANCELs of early waiting ids, and add a C++ linear-scan solution as a TLE wrong. A vector with binary search and erase may still pass. If that is acceptable, lower the claim: present the sorted list as a valid approach and let the rules (priority, move-up, smallest seat) carry the difficulty.

## van-round-on-the-road-tree (minor)

The stated complexity of the brute approach is wrong. item.json says `O(q · n^2)` for 'try the orders of the stops', but trying all orders of k stops is factorial. The editorial itself says 'The first is factorial', so the two texts contradict each other.

**Fix:** Set the brute time to `O(q · k! · k)` after `O(n^3)` for the distance table (or `O(n^3 + q · k! · k)`), and fix the Hinglish copy if it repeats the value.

## packing-desks-that-slow-down (minor)

The most natural wrong idea is covered only by luck. It picks the p desks once, by the time each needs for its equal share of parcels (ceil(m/p), or all m), and then binary searches the time. It passes every sample, minimal, edge, random_small and anti test. Only 3 of the 5 `random_large` tests reject the ceil version, and only 2 reject the floor version. The listed wrong solution sorts by the first parcel only.

**Fix:** Add small edge tests: `3 2 12 / 3 3 / 2 0 / 7 0` (answer 18, the preselecting solution gives 20) and `3 2 10 / 9 0 / 2 4 / 5 0` (answer 32, the preselecting solution gives 35). Add this idea as a listed wrong solution.

## cheapest-permit-set-for-shops (minor)

The tests contain a road from a town to itself and several roads between the same two towns (edge test `2 3 1 1 / 2 / 1 1 0 / 1 2 6 / 1 2 5`), and town 1 can be a shop (edge test 'town 1 itself counts as a shop'). The statement says none of this: it speaks of shops 'in other towns', which suggests that town 1 is never in the list.

**Fix:** Add one sentence: 'Two towns may be joined by more than one road, a road may lead back to the same town, and town 1 itself may be in the shop list (it is always reached).' Change 'shops in other towns' to 'shops in several towns', in both languages.

## help-desk-token-service (important)

The plain-list idea passes in C++, so the heap, map and list this last L3 problem (1800) is meant to test are not needed. I wrote a vector scan for every command (g++ -O2). It gave the right answer on all 12 random_large and anti tests, using about 0.66 to 0.76 s CPU on the heaviest ones (the `full` tests, q = 50000) against a 1 s limit. Only the Python version of this idea is checked as TLE.

**Fix:** Raise q to about 1.5*10^5 or 2*10^5 (keep the 60% ADD then SERVE shape in the anti tests), raise the time limits for all languages if the references need it, and add a C++ list-scan solution marked TLE.

## helper-carries-heaviest-box-cart (important)

This is a known site problem with only the story changed: LeetCode CN LCP 12 (questions in fixed order, at most m days, each day the longest question may be given to a friend, minimise the largest daily time). I know that problem from memory and did not look it up. The rule is the same (split an array into at most k consecutive blocks, minimise the largest value of sum minus maximum), as are the input (array and k) and the output (0 when k = n). A pasted solution passes.

**Fix:** Change the rule, not only the story. For example, the helper can carry by hand only a box of at most H kg, so the free box of a trip is the heaviest one with weight <= H, and if there is none everything goes on the cart. The load still never falls when a box is added, so binary search with greedy filling stays right, and the pasted version fails.

## tailor-orders-with-promised-ones (important)

The heap is not needed in C++. Scanning a plain vector for the longest free order (the idea of wrong-slow.py, checked as TLE only in Python) gave the right answer on all 10 random_large and anti tests. It used at most about 0.5 s CPU on the `evict` tests (n = 60000) against a 1 s limit. The slot asks for a greedy with a heap or sorting at 1500.

**Fix:** Raise n to about 2*10^5 with the same `evict` shape (about 11 times more scanning), and add a C++ scan solution marked TLE.

## office-training-one-buddy-allowed (important)

The hand walk in the editorial (en and hg) has wrong arithmetic: "pair 10 + 0 + (10 - 10) = 20". That sum is 10, not 20. By the editorial's own rule, person 1's `alone` value is 10 + absent[2] = 10 + 10 = 20, so pair is 20 + (10 - 10) = 20. A learner checking the recurrence by hand is misled. The code and the final answer are right.

**Fix:** Write "out 20, alone 10 + 10 = 20, and pair 20 + (10 - 10) = 20" in editorial.md and editorial.hg.md.

## festival-drum-pattern-find-one-beat (minor)

The slot asks for recursion, but the level k never affects the answer, because each pattern starts with the whole previous one. Beat m is 1 for m = 1, and otherwise 2 plus the number of trailing zero bits of m - 1. I checked this for every beat up to level 15. So a one-line loop that ignores k is fully correct, and no recursion is needed.

**Fix:** Make the level matter, for example play the first copy reversed or put the shortened copy first, so that position m must be followed down level by level.

## helmet-order-carton-loading (minor)

The editorial says trying every carton count is far too slow, "with k = 1 ... a billion tries", but no test has a small k together with a large m and a large n except k = 2 (seed 23). A C++ loop over all carton counts passed all 8 random_large and anti tests, 0.35 s CPU at most. The one test with k = 1 and n = 10^9 has m = 0. There is also no solution marked TLE.

**Fix:** Add an anti test such as `1000000000 1000000 1 999999 1000000000 5` (expected 999999000000005; the C++ loop took 1.06 s CPU on it) and a loop solution marked TLE. A larger bound on n would separate it more clearly.

## floor-robot-with-two-turns (minor)

The approach called "brute" (and brute.py) is now jump doubling in O(R*C*log t), but the editorial's Brute force section still describes playing every second and says it is too slow. The text and the code shown for the same approach do not match. The files were being edited while I reviewed.

**Fix:** Describe jump doubling in the Brute force section (en and hg), or say there that playing every second is the first idea and doubling is the slower correct one.

## stream-stones-no-repeat-jump (minor)

The editorial says the number of jump sequences "grows about two times with every extra stone". Counting them gives a factor of about 1.42 per stone, because longer jumps use up several stones. The conclusion (hopeless for 100000 stones) is still right.

**Fix:** Say "grows about 1.4 times with every extra stone", or "doubles about every two stones", in both languages.
