export function cards(rooms) {
  return rooms.map((room) => {
    let who = "Empty room";
    try {
      who = room.student.split(" ")[0];
    } catch (error) {
      console.error(error.message);
    }
    return `${room.number} | ${who} | ${room.cans}`;
  });
}
