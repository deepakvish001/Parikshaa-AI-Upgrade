/**
 * For `vi.mock` in the rooms' tests: a room drawn on its own takes the test's client as it is, and the candidate is
 * known. Kept without imports: what it mocks is loaded by the rest of the tests' tools.
 */
export const plainClient = async (real: () => Promise<unknown>) => ({ ...((await real()) as object), useRooms: (client: unknown) => client });
export const plainMe = async (real: () => Promise<unknown>) => ({ ...((await real()) as object), useMe: () => ({ data: { id: "c1", email: "dev@example.com", name: "Dev Sharma", createdAt: "2026-12-01T06:00:00.000Z" } }) });
