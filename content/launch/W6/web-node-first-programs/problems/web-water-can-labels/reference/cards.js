export function cards(rooms) {
  return rooms.map((room) => {
    const who = room.student ? room.student.split(" ")[0] : "Empty room";
    return `${room.number} | ${who} | ${room.cans}`;
  });
}
