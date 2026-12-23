import { describe, expect, it } from "vitest";
import { groupTabs, isLaneTab, LANE_TABS, LEARN_GROUPS, tabAllowed, tabShown, type PracticeTabCan } from "./learn-nav.ts";

/** TP2 to TP8's console pages (docs/learn/launch/tp-all/SEAM.md): each in one group, for its own people, once built. */

const NOBODY: PracticeTabCan = { content: false, read: false, manage: false, learners: false };
const named = LEARN_GROUPS.flatMap((g) => g.tabs.map(([tab]) => tab));

describe("the lanes' console tabs", () => {
  it("are each in exactly one group of the sidebar", () => {
    for (const tab of Object.keys(LANE_TABS)) expect(named.filter((t) => t === tab), tab).toHaveLength(1);
  });

  it("are for whoever holds what they need, and nobody else", () => {
    for (const [tab, { needs }] of Object.entries(LANE_TABS)) {
      const id = named.find((t) => t === tab)!;
      expect(tabAllowed(id, NOBODY), tab).toBe(false);
      expect(tabAllowed(id, { ...NOBODY, [needs]: true }), tab).toBe(true);
    }
    // The service desk sees no page but its own.
    for (const desk of ["moderate", "fulfil", "support"] as const)
      for (const tab of named) expect(tabAllowed(tab, { ...NOBODY, [desk]: true }), `${desk} ${tab}`).toBe(isLaneTab(tab) && LANE_TABS[tab].needs === desk);
  });

  it("show once their lane has built them", () => {
    const all: PracticeTabCan = { content: true, read: true, manage: true, learners: true, review: true, moderate: true, fulfil: true, support: true };
    for (const g of LEARN_GROUPS)
      for (const [tab] of g.tabs)
        if (isLaneTab(tab)) {
          expect(tabShown(tab, { pictures: true, solutions: true }), tab).toBe(LANE_TABS[tab].built);
          expect(groupTabs(g.id, all).some(([t]) => t === tab), tab).toBe(LANE_TABS[tab].built);
        }
  });
});
