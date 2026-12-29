import { useLearn } from "../context.tsx";
import { SW } from "./words.ts";

const apple = (): boolean => /Mac|iPhone|iPad/.test(navigator.platform);

/** The keys Studio and its editor (CodeEditor.tsx: CodeMirror's own keymaps) answer to. `Mod` is Ctrl, or ⌘ on a Mac. */
const KEYS: readonly (readonly [string, string])[] = [
  ["Mod Enter", "Run"],
  ["Mod '", "Submit"],
  ["Mod Z", "Undo"],
  ["Mod Shift Z", "Redo"],
  ["Mod /", "Comment the line, or uncomment it"],
  ["Tab", "Indent"],
  ["Shift Tab", "Indent less"],
  ["Alt ↑", "Move the line up"],
  ["Alt ↓", "Move the line down"],
  ["Shift Alt ↓", "Copy the line below"],
  ["Mod Shift K", "Delete the line"],
  ["Mod Alt ↓", "One more cursor, on the line below"],
  ["Ctrl Space", "Suggest a word"],
  ["Esc then Tab", "Leave the editor"],
  ["← →", "On a tab: the tab before, the next one"],
  ["Delete", "On a tab: close it"],
];

export function Shortcuts() {
  const { t } = useLearn();
  const mod = apple() ? "⌘" : "Ctrl";
  return (
    <div className="sto-page">
      <p className="ln-faint lw-small">{t(SW.keysNote)}</p>
      <dl className="sto-keys">
        {KEYS.map(([keys, does]) => (
          <div key={keys}>
            <dt>
              {keys.split(" ").map((k, i) => (k === "then" ? <span key={i}> then </span> : <kbd key={i}>{k === "Mod" ? mod : k}</kbd>))}
            </dt>
            <dd>{does}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
