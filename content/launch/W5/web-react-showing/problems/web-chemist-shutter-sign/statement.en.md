Arogya Chemist has one sign, and it hangs in front of the window by day and in front of the shutter by night. The shutter goes up and down, but the sign says `Open now` all the time. **Change the component `ShutterSign` in `shutter-sign.jsx` so that the sign tells the truth.** The shop, `chemist-shop.jsx`, is given: its four buttons choose a moment, and you need not read it.

The sign gets three props: `open` is `true` or `false`, `opensAt` and `closesAt` are texts like `8 am`. Keep the box `sign`. In it, the elements with the classes `now` and `next` each show one text:

| | shop open | shop closed |
|---|---|---|
| `now` | `Open now` | `Closed` |
| `next` | `Until 10 pm` | `Opens at 8 am` |

The times in the table are Monday's. Sunday has others, so take them from the props.

An `if` cannot stand inside the braces of JSX. What can stand there is `condition ? a : b`. Read it as a question with two answers: when the condition is true you get `a`, otherwise `b`. For example, `{raining ? "Take an umbrella" : "Walk"}` shows one of two texts.

**Example.** `<ShutterSign open={false} opensAt="8 am" closesAt="10 pm" />` shows `Closed` and below it `Opens at 8 am`.
