**Write `prepare(db)` in `indexes.js`** so that five slow screens of a repair shop, ready in `screens.js`, become fast with only **three** indexes, `_id_` not counted. It runs at every start; the 900 jobs are there by then. Every field has one plain value.

| Screen | What it asks for |
|---|---|
| `/queue` | one `branch`, `status` waiting or in work; by `promised`, earliest first; 20 jobs |
| `/numbers` | one `branch`; only the field `status`, to count how many are in each |
| `/book` | one `technician`; by `takenOn`, newest first; 10 jobs |
| `/month` | one `technician`, `takenOn` from one day to another; only the field `bill`, to add up |
| `/dear` | all jobs; by `brand` from A to Z, in each brand the highest `bill` first; 25 jobs |

`GET /meter` tells what the screen before it cost: documents `looked` at, `keys` read in an index, and `sortedInMemory`. No screen may sort in memory, and these are the limits:

| Screen | `looked` | `keys` |
|---|---|---|
| `/queue` | 20 | 100 |
| `/numbers` | 0 | 320 |
| `/book` | 10 | 20 |
| `/month` | 0 | 80 |
| `/dear` | 25 | 30 |

`GET /indexes` shows the indexes you have. More than one set of three is right.
