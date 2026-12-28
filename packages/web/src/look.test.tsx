import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useLook, usePageTheme, useTheme } from "./look.ts";

const root = document.documentElement;
afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.unstubAllGlobals();
});

function Wearing({ children }: { readonly children?: React.ReactNode }) {
  useLook();
  return <>{children}</>;
}

it("keeps the look while either of two apps, one inside the other, is on the page", () => {
  const page = render(<Wearing><Wearing /></Wearing>);
  expect(root.getAttribute("data-look")).toBe("v7");
  page.rerender(<Wearing />);
  expect(root.getAttribute("data-look")).toBe("v7");
  page.unmount();
  expect(root.hasAttribute("data-look")).toBe(false);
});

function Exam({ named }: { readonly named: boolean }) {
  usePageTheme(named);
  const { choose } = useTheme();
  return <button onClick={() => choose("light")}>Light</button>;
}

it("names the device's theme, follows it as it changes, and keeps the candidate's own choice over it", () => {
  let dark = true;
  const heard = new Set<() => void>();
  vi.stubGlobal("matchMedia", () => ({ get matches() { return dark; }, addEventListener: (_: string, f: () => void) => heard.add(f), removeEventListener: (_: string, f: () => void) => heard.delete(f) }));
  const device = (next: boolean) => act(() => { dark = next; heard.forEach((f) => f()); });
  render(<Exam named />);
  expect(root.getAttribute("data-theme")).toBe("dark");
  device(false);
  expect(root.getAttribute("data-theme")).toBe("light");
  device(true);
  act(() => screen.getByRole("button", { name: "Light" }).click());
  expect(root.getAttribute("data-theme")).toBe("light");
  expect(localStorage.getItem("parikshaa.theme")).toBe("light");
});

it("leaves the older pages to the stylesheet until something is chosen", () => {
  render(<Exam named={false} />);
  expect(root.hasAttribute("data-theme")).toBe(false);
  act(() => screen.getByRole("button", { name: "Light" }).click());
  expect(root.getAttribute("data-theme")).toBe("light");
});
