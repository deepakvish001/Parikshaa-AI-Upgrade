import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { ConsoleClient } from "../api.ts";
import type { ContentRef } from "./Content.tsx";
import { PracticePanel, type PracticeCan } from "./Practice.tsx";

/**
 * TP1 S0c: the content manager's three views (list, item, editor) and the way between them, which lane L6 keeps. The
 * stubs have no buttons yet, so stand-ins here call the props the way L6's pages will.
 */

vi.mock("./Content.tsx", () => ({
  Content: ({ onOpen, onNew }: { onOpen: (item: ContentRef) => void; onNew: () => void }) => (
    <section aria-label="Content">
      <button type="button" onClick={() => onOpen({ ns: "dsa", slug: "two-sum" })}>
        Open two-sum
      </button>
      <button type="button" onClick={onNew}>
        New item
      </button>
    </section>
  ),
}));
vi.mock("./ContentItem.tsx", () => ({
  ContentItem: ({ item, onEdit, onBack }: { item: ContentRef; onEdit: () => void; onBack: () => void }) => (
    <section aria-label="Content item">
      <h2>
        {item.ns}/{item.slug}
      </h2>
      <button type="button" onClick={onEdit}>
        Edit
      </button>
      <button type="button" onClick={onBack}>
        Back
      </button>
    </section>
  ),
}));
vi.mock("./ContentEditor.tsx", () => ({
  ContentEditor: ({ item, onDone }: { item: ContentRef | null; onDone: (saved: ContentRef | null) => void }) => (
    <section aria-label="Content editor">
      <p>{item === null ? "A new item" : `Editing ${item.slug}`}</p>
      <button type="button" onClick={() => onDone({ ns: "lesson", slug: "fresh" })}>
        Save
      </button>
      <button type="button" onClick={() => onDone(null)}>
        Cancel
      </button>
    </section>
  ),
}));

const can: PracticeCan = { manage: false, write: false, read: false, readLearners: false, bank: false, content: { read: true, edit: "yes", publish: "no" } };

function show() {
  const client = { learnSettings: vi.fn() } as unknown as ConsoleClient;
  render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <PracticePanel client={client} can={can} group="content" />
    </QueryClientProvider>,
  );
}

describe("the content manager's views", () => {
  it("opens an item, edits it, and comes back to it", async () => {
    show();
    await userEvent.click(screen.getByRole("tab", { name: "Content" }));
    await userEvent.click(await screen.findByRole("button", { name: "Open two-sum" }));
    expect(await screen.findByRole("heading", { name: "dsa/two-sum" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Edit" }));
    expect(await screen.findByText("Editing two-sum")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(await screen.findByRole("heading", { name: "dsa/two-sum" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Back" }));
    expect(await screen.findByRole("button", { name: "New item" })).toBeInTheDocument();
  });

  it("starts a new item, and opens it once it is saved; a new item left unsaved goes back to the list", async () => {
    show();
    await userEvent.click(screen.getByRole("tab", { name: "Content" }));
    await userEvent.click(await screen.findByRole("button", { name: "New item" }));
    expect(await screen.findByText("A new item")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    await userEvent.click(await screen.findByRole("button", { name: "New item" }));
    await userEvent.click(await screen.findByRole("button", { name: "Save" }));
    expect(await screen.findByRole("heading", { name: "lesson/fresh" })).toBeInTheDocument();
  });
});
