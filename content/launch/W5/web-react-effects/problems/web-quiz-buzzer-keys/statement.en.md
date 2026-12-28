At the school's Friday quiz two teams share one keyboard. The host opens a question, and the team that presses its key first may answer. The page does not hear the keys yet. **In `quiz-buzzer.jsx`, make the two keys buzz.** The other files are fixed. Keep the button and the ids `state` and `buzzes`.

- While a question is open, the key `A` buzzes for Team Lotus and `L` for Team Banyan. Small and capital letters count the same.
- The keys work **wherever the focus is**.
- The first buzz rings the buzzer once with `ringBuzzer()`, adds a line such as `Question 1: Team Lotus` to `#buzzes`, and closes the question: `#state` says `Question 1 is closed`.
- While no question is open the keys do nothing: no line, no ring. Other keys never do anything.
- The host may open the next question before anybody buzzed. A buzz then belongs to the new question.
- **Put the quiz away** takes the component off the page. After that no key rings the buzzer.

The strip at the bottom counts each ring: `Buzzer rang 1 time`.

**Example.** Press **Open question 1**, then `A`, then `L`. There is one line, `Question 1: Team Lotus`, and the strip says `Buzzer rang 1 time`.
