export interface Notice {
  id: number;
  ward: string;
  text: string;
}

interface Shelf {
  notices: Notice[];
  nextId: number;
  reads: number;
}

// Kept on globalThis: Next builds pages and route handlers apart, and each would have notices of its own.
const shared = globalThis as typeof globalThis & { noticeShelf?: Shelf };
const shelf = (shared.noticeShelf ??= {
  notices: [
    { id: 5, ward: "Old Bazaar", text: "The reading room opens at 8 from Monday" },
    { id: 4, ward: "Ghat", text: "Life jackets are now free for children on all boats" },
    { id: 3, ward: "Mill Colony", text: "Lost near Gate 3: a brown school bag" },
    { id: 2, ward: "Station Road", text: "The foot bridge is closed for painting until Friday" },
    { id: 1, ward: "Ghat", text: "The ferry starts half an hour later on Sunday" },
  ],
  nextId: 6,
  reads: 0,
});

/** All notices, the newest first. */
export async function getNotices(): Promise<Notice[]> {
  shelf.reads += 1;
  return [...shelf.notices];
}

export async function addNotice(ward: string, text: string): Promise<void> {
  shelf.notices.unshift({ id: shelf.nextId++, ward, text });
}

export async function removeNotice(id: number): Promise<void> {
  shelf.notices = shelf.notices.filter((notice) => notice.id !== id);
}

/** How often getNotices() was called since the server started. */
export const noticeReads = () => shelf.reads;
