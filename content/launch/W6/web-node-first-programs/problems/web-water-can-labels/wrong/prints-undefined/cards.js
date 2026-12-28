export function cards(rooms) {
  return rooms.map((room) => {
    const firstName = room.student?.split(" ")[0];
    return `${room.number} | ${firstName} | ${room.cans}`;
  });
}
