import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CodeEditor } from "./CodeEditor.tsx";

describe("the editor in the light theme", () => {
  it("has the code tokens' colours, and the brand's own where a page has none", () => {
    const { container } = render(<CodeEditor value={"#include <iostream>\nint main() { return 0; } // end"} language="cpp" label="Code" disabled={false} onChange={() => undefined} />);
    const css = [...document.querySelectorAll("style")].map((s) => s.textContent).join("\n");
    const colour = (text: string) => {
      const span = [...container.querySelectorAll(".cm-line span")].find((s) => s.textContent === text)!;
      return span.className.split(" ").map((c) => new RegExp(`\\.${c} \\{[^}]*?color: ([^;]+);`).exec(css)?.[1]).find((c) => c !== undefined);
    };
    expect(colour("<iostream>")).toBe("var(--code-str, var(--success))");
    expect(colour("return")).toBe("var(--code-kw, var(--primary))");
    expect(colour("main")).toBe("var(--code-fn, var(--review))");
    expect(colour("// end")).toBe("var(--code-com, var(--text-muted))");
  });
});
