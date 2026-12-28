Before he starts the scooter at noon, Santosh opens the delivery page of Annapurna Tiffins on his phone. It has a tick box for each area. He ticks the areas of his round, and the page puts each tick into the address: `/deliveries?area=Camp&area=Kothrud`. The server does not look at them. It always sends every delivery in Pune.

**In `server.js`, change `GET /deliveries`** so that it sends only the areas asked for. The deliveries are in `deliveries.js`, which you cannot change. Every answer has status `200` and is a list of whole deliveries.

| The address | The list |
|---|---|
| `/deliveries` | all deliveries |
| `/deliveries?area=` | all: an empty `area` counts as not given |
| `/deliveries?area=Camp` | those of Camp |
| `/deliveries?area=Camp&area=Kothrud` | those of both areas, and so on for more |
| `/deliveries?area=Hadapsar`, where nothing goes today | `[]` |

- The list keeps the order of `deliveries.js`, whatever the order in the address. No delivery comes twice, even when an area does.
- A name must match whole, letter for letter: Aundh and Aundh Road are two areas, and `camp` is none.
- A space in a name may come as `%20` or as `+`.

**Example.** `GET /deliveries?area=Kothrud` answers:

```json
[{"id": 45, "area": "Kothrud", "customer": "Meera Joshi", "dabbas": 4}]
```

The line that listens on `process.env.PORT` is there already.
