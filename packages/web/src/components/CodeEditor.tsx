import { useEffect, useRef } from "react";
import { autocompletion, closeBrackets, closeBracketsKeymap, completeAnyWord } from "@codemirror/autocomplete";
import { cpp } from "@codemirror/lang-cpp";
import { java } from "@codemirror/lang-java";
import { javascript } from "@codemirror/lang-javascript";
import { python } from "@codemirror/lang-python";
import { SQLite, sql } from "@codemirror/lang-sql";
import { defaultKeymap, history, historyKeymap, indentWithTab } from "@codemirror/commands";
import { HighlightStyle, bracketMatching, indentOnInput, indentRange, indentUnit, syntaxHighlighting } from "@codemirror/language";
import { Compartment, EditorState, Prec, type Extension } from "@codemirror/state";
import { EditorView, drawSelection, highlightActiveLine, highlightActiveLineGutter, keymap, lineNumbers } from "@codemirror/view";
import { tags } from "@lezer/highlight";

export interface Props {
  readonly value: string;
  readonly language: string;
  readonly label: string;
  readonly disabled: boolean;
  readonly onChange: (value: string) => void;
  readonly dark?: boolean;
  readonly fontSize?: number;
  /** Offer completion: the exam decides, and most say no. */
  readonly completion?: boolean;
  /** Ctrl/Cmd+Enter. */
  readonly onRunShortcut?: () => void;
  /** Shift+Enter, where a page has a next editor to go on to (a notebook's cells). */
  readonly onRunNextShortcut?: () => void;
  /** Ctrl/Cmd+'. */
  readonly onSubmitShortcut?: () => void;
  /**
   * Optional (Learn's editor tools, TP1): the editor once it is made, and null when it goes, for `reindent` and
   * focus. Nothing else (contest, exam) passes it, and nothing changes for them.
   */
  readonly onReady?: (view: EditorView | null) => void;
  /** Optional: spaces per indent and per tab; unset keeps the editor's own default, as before. */
  readonly tabSize?: number;
  /** Optional (Learn's Code Studio): a language this editor does not know, in place of `language`'s own. Kept for the editor's life. */
  readonly mode?: Extension;
}

/**
 * Re-indents the whole code by the language's own rules (CodeMirror has no formatter for C++, Java or Python: this
 * fixes indentation only). Learn calls it through `onReady`'s view; false when nothing changed.
 */
export function reindent(view: EditorView): boolean {
  const changes = indentRange(view.state, 0, view.state.doc.length);
  if (changes.empty) return false;
  view.dispatch({ changes, userEvent: "input.indent" });
  return true;
}

const tabbing = (size: number | undefined): Extension => (size === undefined ? [] : [EditorState.tabSize.of(size), indentUnit.of(" ".repeat(size))]);

const syntax = (language: string): Extension => {
  switch (language) {
    case "python":
      return python();
    case "javascript":
      return javascript();
    case "c":
    case "cpp":
      return cpp();
    case "java":
      return java();
    case "sql":
      return sql({ dialect: SQLite });
    default:
      return [];
  }
};

/** Colours for the dark editor, from the brand's ink palette. */
const darkHighlight = HighlightStyle.define([
  { tag: [tags.keyword, tags.controlKeyword, tags.moduleKeyword, tags.operatorKeyword], color: "#c7a0ff" },
  { tag: [tags.string, tags.special(tags.string)], color: "#9fe39f" },
  { tag: [tags.number, tags.bool, tags.null], color: "#ffb86b" },
  // 5.05:1 on the active line (#1a2140), 5.75:1 on the editor: #7d86a8 was 4.38:1 on the active line, under AA.
  { tag: [tags.comment, tags.lineComment, tags.blockComment], color: "#8891b3", fontStyle: "italic" },
  { tag: [tags.function(tags.variableName), tags.function(tags.propertyName)], color: "#7ec8ff" },
  { tag: [tags.typeName, tags.className], color: "#ffd479" },
  { tag: [tags.definition(tags.variableName)], color: "#e6e9f5" },
  { tag: [tags.operator, tags.punctuation], color: "#b8c0de" },
]);

/**
 * Colours for the light editor: Learn's code tokens, and where a page has none (the exam) the brand's own text colours,
 * as base.css gives a code block, so they follow the page's theme. On light, each is 4.5:1 on the background and on the
 * active line.
 */
const lightHighlight = HighlightStyle.define([
  { tag: [tags.keyword, tags.controlKeyword, tags.moduleKeyword, tags.operatorKeyword, tags.processingInstruction, tags.meta], color: "var(--code-kw, var(--primary))" },
  { tag: [tags.string, tags.special(tags.string)], color: "var(--code-str, var(--success))" },
  { tag: [tags.number, tags.bool, tags.null], color: "var(--code-num, var(--warning))" },
  { tag: [tags.comment, tags.lineComment, tags.blockComment], color: "var(--code-com, var(--text-muted))", fontStyle: "italic" },
  { tag: [tags.function(tags.variableName), tags.function(tags.propertyName), tags.function(tags.definition(tags.variableName))], color: "var(--code-fn, var(--review))" },
  { tag: [tags.typeName, tags.className], color: "var(--code-ty, var(--info))" },
]);

const light: Extension = [
  syntaxHighlighting(lightHighlight),
  EditorView.theme({ "&": { backgroundColor: "var(--surface, #fff)" } }, { dark: false }),
];

const dark: Extension = [
  syntaxHighlighting(darkHighlight),
  EditorView.theme(
    {
      "&": { backgroundColor: "var(--code-bg, #11162b)", color: "#e6e9f5" },
      ".cm-content": { caretColor: "#ffffff" },
      ".cm-gutters": { backgroundColor: "var(--code-bg, #0c1022)", color: "var(--text-disabled, #6c7596)", border: "none" },
      ".cm-activeLine": { backgroundColor: "var(--code-line, #1a2140)" },
      ".cm-activeLineGutter": { backgroundColor: "var(--code-line, #1a2140)", color: "#c9cfe8" },
      "&.cm-focused .cm-cursor": { borderLeftColor: "#ffffff" },
      "&.cm-focused .cm-selectionBackground, .cm-selectionBackground, ::selection": { backgroundColor: "#34407a" },
      ".cm-matchingBracket": { backgroundColor: "#2c3a6e", outline: "1px solid #5a6bb8" },
      ".cm-tooltip": { backgroundColor: "#1a2140", color: "#e6e9f5", border: "1px solid #34407a" },
    },
    { dark: true },
  ),
];

const sized = (px: number): Extension => EditorView.theme({ "&": { fontSize: `${px}px` }, ".cm-content, .cm-gutter": { minHeight: "100%" } });

/** Completion, when the exam allows it: the language's own, and any word already in the file. */
const completing = (on: boolean): Extension =>
  on ? [autocompletion(), EditorState.languageData.of(() => [{ autocomplete: completeAnyWord }])] : [];

/**
 * What the editor always does: highlighting, line numbers, bracket matching
 * and closing, auto-indent, undo. Completion is the exam's choice and off by
 * default: an assessment of whether someone can write code should not, unasked,
 * have an editor that writes it for them.
 */
const setup: Extension = [
  lineNumbers(),
  highlightActiveLine(),
  highlightActiveLineGutter(),
  drawSelection(),
  history(),
  indentOnInput(),
  bracketMatching(),
  closeBrackets(),
  keymap.of([...closeBracketsKeymap, ...defaultKeymap, ...historyKeymap, indentWithTab]),
];

/**
 * A code editor for one answer. Tab indents, as it does in every editor a candidate has used;
 * Escape then Tab moves focus on, so the page stays keyboard-navigable.
 */
export function CodeEditor({ value, language, label, disabled, onChange, dark: isDark = false, fontSize = 14, completion = false, onRunShortcut, onRunNextShortcut, onSubmitShortcut, onReady, tabSize, mode }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const view = useRef<EditorView | null>(null);
  const languageSlot = useRef(new Compartment());
  const editableSlot = useRef(new Compartment());
  const themeSlot = useRef(new Compartment());
  const sizeSlot = useRef(new Compartment());
  const completionSlot = useRef(new Compartment());
  const tabSlot = useRef(new Compartment());
  const readyRef = useRef(onReady);
  readyRef.current = onReady;
  const modeRef = useRef(mode);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const runRef = useRef(onRunShortcut);
  runRef.current = onRunShortcut;
  const runNextRef = useRef(onRunNextShortcut);
  runNextRef.current = onRunNextShortcut;
  const submitRef = useRef(onSubmitShortcut);
  submitRef.current = onSubmitShortcut;

  useEffect(() => {
    if (host.current === null) return;
    const shortcuts = Prec.highest(
      keymap.of([
        { key: "Mod-Enter", run: () => (runRef.current === undefined ? false : (runRef.current(), true)) },
        { key: "Shift-Enter", run: () => (runNextRef.current === undefined ? false : (runNextRef.current(), true)) },
        { key: "Mod-'", run: () => (submitRef.current === undefined ? false : (submitRef.current(), true)) },
      ]),
    );
    const editor = new EditorView({
      parent: host.current,
      state: EditorState.create({
        doc: value,
        extensions: [
          shortcuts,
          setup,
          languageSlot.current.of(modeRef.current ?? syntax(language)),
          editableSlot.current.of(EditorView.editable.of(!disabled)),
          themeSlot.current.of(isDark ? dark : light),
          sizeSlot.current.of(sized(fontSize)),
          completionSlot.current.of(completing(completion)),
          tabSlot.current.of(tabbing(tabSize)),
          // In the tab order by name too: a long line scrolls the editor sideways (SQL on a phone), and axe
          // counts a scrolling region as reachable only through a focusable element inside it.
          EditorView.contentAttributes.of({ "aria-label": label, tabindex: "0" }),
          EditorView.updateListener.of((update) => {
            if (update.docChanged) onChangeRef.current(update.state.doc.toString());
          }),
        ],
      }),
    });
    view.current = editor;
    readyRef.current?.(editor);
    return () => {
      readyRef.current?.(null);
      editor.destroy();
    };
    // Created once; the effects below keep it in step.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // A value set from outside — a restored draft, a language switch, a reset —
  // replaces the document; the editor's own edits arrive here already equal.
  useEffect(() => {
    const editor = view.current;
    if (editor !== null && editor.state.doc.toString() !== value) {
      editor.dispatch({ changes: { from: 0, to: editor.state.doc.length, insert: value } });
    }
  }, [value]);

  useEffect(() => {
    view.current?.dispatch({ effects: languageSlot.current.reconfigure(modeRef.current ?? syntax(language)) });
  }, [language]);

  useEffect(() => {
    view.current?.dispatch({ effects: editableSlot.current.reconfigure(EditorView.editable.of(!disabled)) });
  }, [disabled]);

  useEffect(() => {
    view.current?.dispatch({ effects: themeSlot.current.reconfigure(isDark ? dark : light) });
  }, [isDark]);

  useEffect(() => {
    view.current?.dispatch({ effects: sizeSlot.current.reconfigure(sized(fontSize)) });
  }, [fontSize]);

  useEffect(() => {
    view.current?.dispatch({ effects: completionSlot.current.reconfigure(completing(completion)) });
  }, [completion]);

  useEffect(() => {
    view.current?.dispatch({ effects: tabSlot.current.reconfigure(tabbing(tabSize)) });
  }, [tabSize]);

  return <div className={`code-editor${isDark ? " dark" : ""}`} ref={host} />;
}
