// Read only, and never run: these lines are here for the types alone.
// A line under @ts-expect-error must be refused. If your types let it through, the comment itself becomes an error.
import { members } from "./data";
import { applyChange, board, labels } from "./member";
import type { Change, EditForm } from "./member";

const card = board(members, "owner")[0];
export const flat: string = card.flat;
export const stays: "owner" | "tenant" = card.stays;
// @ts-expect-error The board must not know the office's note.
card.note;
// @ts-expect-error Nobody stays as a "tenent".
board(members, "tenent");

applyChange(members[0], {});
applyChange(members[0], { vehicles: 0, note: undefined });
// @ts-expect-error A change has no id.
applyChange(members[0], { id: "M-9" });
// @ts-expect-error A flat is a text, such as "A-102".
applyChange(members[0], { flat: 102 });

// A change may leave fields out. The form may not.
export const nothing: Change = {};
export const full: EditForm = { name: "", flat: "", stays: "owner", vehicles: 0, note: "" };
// @ts-expect-error The note is missing.
export const half: EditForm = { name: "", flat: "", stays: "owner", vehicles: 0 };

export const noteLabel: string = labels.note;
// @ts-expect-error The id is not in the form, so it has no label.
labels.id;
