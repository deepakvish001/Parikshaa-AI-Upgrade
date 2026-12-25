# Problems a strong person should look at first (S9 to S13, their tests, the contests)

The writers named these themselves (25 Dec 2026). Every one passes the validator: its references agree with a plain brute force on
small inputs and with each other on large ones. What is left is judgement: is the rating honest, is the proof complete, is
the idea new enough. Best read by someone rated 2200 or more on Codeforces, S13 first.

**Claims checked by computer, not proved** (S13): `magician-turns-k-cards`, `club-friend-tree-exactly-k-rounds`, `pawn-row-with-k-mirror-words`,
`spice-wagon-bundles-cut-two-ways` (number of states), `green-start-seconds-on-linked-signals`, `clean-cut-crystal-logbook`,
`filter-wheels-within-dimming`, `crystals-that-change-ovens`, `mango-orchard-watchman-round`, `bee-box-walk-one-value-changes`,
`longest-time-without-cleaning`, `two-closed-crossings-cut-the-city`.

**Rating may be too high**
- S13: `camels-that-reach-their-oasis`, `one-trail-may-vanish-tonight`, `cinnamon-dryer-equal-batches`, `mine-phones-worst-cable-bill`,
  `rock-crusher-least-start`, `dust-beside-the-drilled-route`, `six-caves-six-rocks`, `rope-partners-deep-well`, the chapter `generating-functions`.
- Contests: S10 `sick-elephant-few-test-kits`, `bird-notebook-full-study-days`; S11 `planetarium-picture-ring-show`; S12 `drum-calls-heard-apart-times`.
- S12 tests: `ballot-boxes-reach-together`, `local-toppers-on-an-audited-stretch`.
- S11: `ladder-1900-2200` numbers 1, 8, 16, 40; `most-pumps-running-far-apart`. S10: `ladder-1700-1900` numbers 1, 2, 4, 18; `lots-needed-for-target-rank`,
  the S10 contest problems `onboarding-order-pending-pull-requests`, `scanner-code-with-one-noise-burst`, `lockers-with-solar-power-today`,
  `sack-sizes-fewest-handcarts`, `baskets-on-counter-run-limits`. S9: test problems 6 and 12.

**A slower C++ program may still pass** (a test's input is at most 1 MiB until plan P37, so `n` cannot be larger)
- S13: `ad-screen-deals-in-every-branch`, `passengers-with-no-route-either-way`, `hottest-cave-on-the-way`, `gentlest-tunnels-one-dynamite`.
- S11: treaps 6 to 9, sqrt and Mo 7, 8, 12, divide and conquer (offline) 2 to 4, `ladder-1900-2200` 28 and 46, `seed-groups-shared-and-combined-traits`,
  the S11 tests 73, 75, 76, 81.

**Close to a known idea** (own story and tests, a known core)
- S13: `first-pawn-near-every-circle`, `puzzle-kit-weight-times-price`, `tunnels-no-team-can-avoid`, `night-closure-tunnel-runs`, `two-borehole-rock-logs`.
- S12 tests: `two-post-vans-fixed-order-calls`, `two-post-offices-on-village-tree`.
- S11: `crane-exchanges`, the radio call count, `exactly-k-light-cable-rings`, `fair-stage-time-for-dancers`, suffix automaton 9 and 11, interactive 1, 9, 10.
- S10: `untie-mandi-tarps`, `inspector-notes-each-new-hottest`, `houses-within-fault-van-reach`, `standup-line-exactly-m-boss-report-pairs`, hashing 12, prefix function 12. S9: constructive 3, 4, 7, 8, greedy 13, 14, 17.

**Two that look alike**: the S7 test `post-van-trips-quarrelling-parcels` and S8 `parcel-trips-quarrelling-boxes`.

**SQL**: `sql-wallet-expiring-credit-statement` is the hardest of the course (a recursive read of JSON): check that L4 is honest. In
`sql-hard-logic` (problems 106 to 109) and in the ten-percent-share problem, some wrong queries already fail the second visible sample, so
the hidden data is not what catches them. Ties and boundaries were chosen by the writers: read that the statement says each one.

**Times measured on a busy machine, to measure again**: S11 geometry III 11 and 12 (Python 2.3 to 2.7 s of 3 s), linear algebra 7, the hull chapter.

**No mutation run** (how many small changes of the solution the tests catch is not measured): the S10 contest problems
`scanner-code-with-one-noise-burst`, `lockers-with-solar-power-today`, `cable-run-past-the-cold-enclosure`; the S11 ones
`closest-clashing-sensors-per-assembly`, `minutes-each-satellite-reaches-home` (compared with the brute force instead).

**S4 to S8, the harder tests**: each new test names the mistake it is for, but not every one has a wrong solution of its own that shows the
test catches it.

**Language tracks (C, C++, Java, Python)**: the judge compares output, so a learner can pass some problems without the feature they are about
(a plain loop for a stream, a hand-made map for `Counter`, overloads for a template). The writers name these: C++ `cricket-runs-pack`,
`bus-board-row-printer`, `post-office-parcel-labels`; C pointers-and-arrays 6 and 7; Java `try-with-resources` in exceptions 7 and 8, queues 1 and 2.
The ratings are guesses, and the Hinglish had no second reader. `java-threads` programs lean on waits: watch their times on the server.
**S11 contests 90, 91, 84**: a C++ program one power too slow may still pass.
