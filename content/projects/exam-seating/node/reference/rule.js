// The rule for one student. It knows nothing of tables or requests: what it is given decides the answer.

export const at = (room, row, column) => `${room} ${row}-${column}`;

// Ground floor seats are few, so everybody who can climb starts at the top.
function roomsFor(student, rooms) {
  return rooms
    .filter((room) => !student.ground || room.floor === 0)
    .sort((a, b) => b.floor - a.floor || (a.room < b.room ? -1 : 1));
}

/**
 * The first seat that suits a student: { room, seat }, or { reason } if there is none.
 * `rooms` are the open ones. `subjectAt` has the subject of every seat that is taken, by at(room, row, column).
 */
export function seatFor(student, rooms, subjectAt) {
  const open = roomsFor(student, rooms);
  if (student.ground && open.length === 0) return { reason: "no_ground_room" };
  let reason = "no_free_seat";
  for (const { room, rows, columns } of open) {
    for (let row = 1; row <= rows; row++) {
      for (let column = 1; column <= columns; column++) {
        if (subjectAt.has(at(room, row, column))) continue;
        const beside = [[row, column - 1], [row, column + 1], [row - 1, column], [row + 1, column]];
        if (beside.every(([r, c]) => subjectAt.get(at(room, r, c)) !== student.subject)) return { room, seat: `${row}-${column}` };
        reason = "same_subject_beside";
      }
    }
  }
  return { reason };
}
