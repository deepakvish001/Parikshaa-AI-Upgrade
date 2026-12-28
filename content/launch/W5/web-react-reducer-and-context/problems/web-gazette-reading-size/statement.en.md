On the front page of the Nadipur Gazette a reader can choose a reading size, but no text follows. Between the picker and the texts stand components that are fixed: they pass nothing on. **Change `reading.tsx`, `size-picker.tsx` and `print-text.tsx`** so that the choice reaches every text. `Reading` already stands around the whole page, see `main.tsx`.

- **Every text** that `PrintText` shows, be it an article, a caption or the quote, keeps the classes `print` and its kind. It also has the class of the chosen size: `size-small`, `size-normal` or `size-large`. At the start it is `size-normal`.
- With **Open lines** on, every text also has the class `open-lines`. At the start it is off.
- **One choice leaves the other as it is.** A new size does not switch Open lines off.
- **There are two pickers**, at the top and at the foot of the page. Both can be used, and both always show the same choice.
- A text that appears later, after **Read on**, has the chosen size at once.

Keep the labels `Small`, `Normal`, `Large` (radio buttons) and `Open lines` (a checkbox).

**Example.** Choose Large at the top: all 7 texts have the class `size-large`, and the picker at the foot shows Large too.
