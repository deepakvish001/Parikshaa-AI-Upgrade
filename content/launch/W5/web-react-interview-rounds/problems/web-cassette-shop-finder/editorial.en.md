## The idea

It is tempting to hold a list, a status and a timer, and to change them by hand whenever something happens. Then every late answer is a danger. Hold the answers instead, **each under its own word**, and let the page follow from the word in the field.

## Step by step

**1. Answers by word.** `answers` is a `Map` from a word to its songs, or to `"failed"`. The rest is worked out:

```tsx
const word = clean(text);
const answer = long ? answers.get(word) : undefined;
const looking = long && answer === undefined;
```

An answer for `ra` that arrives late goes under `ra`. The field says `ragini`, so nothing changes on the page. The memory you were asked for is there too, and Escape has only to empty the text.

**2. Wait for the typing to end.** An effect starts a timer for the word, and its clean-up stops it at the next letter:

```tsx
const timer = setTimeout(() => ask(word), PAUSE);
return () => clearTimeout(timer);
```

**3. One gate for asking.** The timer, Enter and Try again all call `ask`. It keeps a set of the words already asked, so the timer that comes after Enter finds nothing to do.

**4. The old songs.** When the text changes, keep the songs that are on the page now. They are shown only while looking.

**5. Focus.** The field and the song buttons make one row of stops, and an arrow moves by one. After a new list, look whether the focus was in it and is now nowhere.

## Common mistakes

- **Showing whatever arrives.** With `ra` at 300 ms and `ragini` at 50, the wrong list wins.
- **Enter without stopping the timer.** The page looks right, but the store room is asked twice.
- **Remembering the text as written.** `RAGINI` is then a new word.
- **Forgetting the focus.** The song you stood on is gone, and the next key goes nowhere.

## In the interview

Read for five minutes and write down the states. First the search with a pause, then late answers, then memory and failure; keys and focus come last. Say aloud why a late answer cannot hurt: that is what the interviewer waits for. Then mention what you would add, such as really stopping an old request with an `AbortController`.

## The whole solution

[[code-tabs]]
