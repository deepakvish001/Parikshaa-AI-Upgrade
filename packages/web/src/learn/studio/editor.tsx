import type { ComponentProps, ComponentType } from "react";
import { PlainCode } from "../../components/PlainCode.tsx";
import type { CodeEditor as TheEditor } from "../../components/CodeEditor.tsx";
import { lazy } from "../../lazy-chunk.ts";

/** The site's code editor, a chunk of its own; a plain field stands in until it comes, and stays where it never does. */
export const CodeEditor = lazy<ComponentType<ComponentProps<typeof TheEditor>>>(() => import("../../components/CodeEditor.tsx").then((m) => ({ default: m.CodeEditor })), (props) => <PlainCode {...props} className="lw-plain" />);
