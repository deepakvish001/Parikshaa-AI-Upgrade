# Session brief: clear names, short statements (29 Dec 2026)

The owner read our problems and asked for this: every problem **named by its topic**, and a statement **a beginner understands in one reading**, with nothing
of the problem lost. You have one lane of about 230 problems. You change four texts of each: the title and the statement, in English and in Hinglish. Nothing else:
not the slug, tests, solutions, starters, hints, editorial or limits. The tool below writes only those four, and raises the version.

## How

```
python3 scripts/content-words.py next N07 20      # read the next 20 problems of your lane that are not done
# write your answers in a file outside the repo, in the form of docs/content/words-example.txt
python3 scripts/content-words.py apply /tmp/a.txt # checks each answer; writes those that pass, says what is wrong with the rest
python3 scripts/content-words.py status N07
node scripts/content-validate.mjs content/launch/<stage> --no-run   # for each stage you touched, at the end
```

Work in batches of 20, commit after each batch, push at least every 60. Write each text yourself: no script that fills a pattern, no model called from a script.
Do not use subagents. A lane takes one session; when your context grows long, go on from `status`.

## The title

- Says **what is built or found**, in the words someone would search for: "KL Divergence of a Diagonal Gaussian", "Merge Overlapping Meeting Times",
  "Top 3 Salaries in Each Department", "Event Delegation on a Complaint List", "Rotate a Refresh Token".
- Three to eight words, at most 64 characters, Title Case, no full stop, no question, no joke, no person's name, no place.
- Unlike every other title in the repo (the tool checks). Where two problems are close, name what differs: "… with One Swap Allowed", "… in O(1) Space".
- **DSA, SQL and contests: name the task, not the trick.** "Longest Chain of Nested Rectangles", never "LIS on Sorted Pairs". Where the problem *is* an algorithm or a data
  structure to build ("Implement a Fenwick Tree"), say so. Where the tool prints `TITLE: DO NOT NAME THE METHOD` (mixed practice, contests, mocks, company
  rounds) be strict: a title that gives the topic away spoils the problem.
- **ML and web: name the technique**, that is what the learner came for. "Find the bug" problems: "Fix: …" and the symptom, never the cause.
- Our own words. Never the title of a problem on another site that is more than a plain name of the task.
- The Hinglish title says the same in Roman Hindi, technical words in English.

## The statement

1. **The first sentence is the task.** What goes in, what comes out. No scene before it.
2. Then the input as a short list, each name in code marks with its meaning; then the rules; then exactly what to return or print, in bold.
3. **Drop the story, keep the things.** The samples, hints, starters and editorial still speak of posters, chairs or marks, so use the same nouns for the data.
   Leave out names of people and towns, weather, feelings and jokes, unless a sample's explanation or a starter speaks of them.
4. Every rule of the old statement is still there: ties, empty input, order, what is counted, tolerance, what must not be changed, "too slow" hints, promises about the input. **A tester who has only
   your text must be able to write the same solution.** This matters more than being short.
5. Every name in code marks, number, table, formula, code block and picture marker stays exactly as it was. The tool refuses an answer that loses one. If one was only
   story (a year, a price nobody uses), name it on a `drop:` line.
6. Short sentences, common words, one idea in each. Explain a hard word in half a line the first time. Easy: about 60 to 110 words; medium: up to 150; hard: up to 190; ML and web up to 60 more.
7. If the old statement is already direct and clear, answer `same` for both and give only the titles. Many of the DSA, SQL and language problems need no more than their first
   paragraph made direct. The machine learning and web ones usually need more.
8. **If the old statement is wrong or unclear against its tests**, do not guess: leave that problem as it is and name it in your last message.

Hinglish: the same text, in the Hinglish a student speaks, in Roman letters; technical words in English; `tum`, not `aap`. Same code words, numbers and lists as the English.

Difficulty stays Easy, Medium or Hard as it is.

## Rules

Only your lane's problems, only your branch. No pull request, no push to another branch, no deploy, no workflow, no other session. Nothing copied from another site, and do not open one.
Do not touch `docs/PREP-TRACKER.md` or any handoff file. When all are done and validated, send one message to the coordinator (`session_01MiRzQ5zSSZKV3vcwcPxfqo`): lane, branch, commit,
how many got a new statement and how many only a title, and any problem left out with the reason.
