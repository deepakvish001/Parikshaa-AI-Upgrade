The fair's site tells the story of each weaver. Three stories one under another make a long page on a phone, so each one should lie behind a fold: you see the name, and a press opens the story. The names are buttons already, but they do nothing yet and every story is in sight.

**Finish the fold**, in `components/fold.tsx` and `app/page.tsx`.

- At first all stories are closed: they cannot be seen.
- A press on a name opens the story of that weaver, the next press closes it. Each fold works by itself, and several can be open.
- The button has `aria-expanded`: `true` while its story is open, else `false`. It stays inside its `<h2>`, and its text is only the name.
- **The HTML that the server sends holds every story, the closed ones too.** Search engines read that HTML, and the fair wants its weavers to be found.

`components/weaver-story.tsx` fetches and draws one story. It cannot be changed, and it works on the server only: `lib/stories.ts` stops the build if one of its users goes to the browser. A fold must hear a press, so it is a client component.

**Example.** Press `Shakuntala Meshram`: `She learned tussar from her aunt in Bhandara, at the age of eleven.` appears, and the other two stay closed.

The class `fold-button` draws + or − from `aria-expanded`.
