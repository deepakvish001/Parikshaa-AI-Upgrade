import type { ComponentProps, ComponentType } from "react";
import { Suspense } from "react";
import { lazy } from "../lazy-chunk.ts";
import type { CodeEditor as TheEditor } from "../components/CodeEditor.tsx";
import { PlainCode } from "../components/PlainCode.tsx";
import { useTheme } from "../look.ts";

/** The languages an interview's code may be in (the API's `LANGUAGES`). */
const LANGUAGES = [
  ["python", "Python"],
  ["javascript", "JavaScript"],
  ["java", "Java"],
  ["cpp", "C++"],
  ["c", "C"],
  ["sql", "SQL"],
  ["text", "Plain text"],
] as const;

const Plain = (props: ComponentProps<typeof TheEditor>) => <PlainCode {...props} className="hr-plain-code" />;
const Editor = lazy<ComponentType<ComponentProps<typeof TheEditor>>>(() => import("../components/CodeEditor.tsx").then((m) => ({ default: m.CodeEditor })), Plain);

/** The exam's own editor in a room's box; a plain text box until it comes, and in its place if it never does. */
export function Code({ value, language, label, disabled = false, onChange }: { readonly value: string; readonly language: string; readonly label: string; readonly disabled?: boolean; readonly onChange: (value: string) => void }) {
  const { dark } = useTheme();
  const props = { value, language, label, disabled, onChange, dark, fontSize: 14 };
  return (
    <div className="hr-code">
      <Suspense fallback={<Plain {...props} />}>
        <Editor {...props} />
      </Suspense>
    </div>
  );
}

export function LanguageSelect({ value, onChange }: { readonly value: string; readonly onChange: (language: string) => void }) {
  return (
    <label className="hr-select">
      <span className="hj-vh">Language</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {LANGUAGES.map(([key, name]) => (
          <option key={key} value={key}>
            {name}
          </option>
        ))}
      </select>
    </label>
  );
}
