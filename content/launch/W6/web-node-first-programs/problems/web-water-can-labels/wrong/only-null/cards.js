export function cards(rooms) {
  return rooms.map((room) => {
    const who = room.student === null ? "Empty room" : room.student.split(" ")[0];
    return `${room.number} | ${who} | ${room.cans}`;
  });
}
