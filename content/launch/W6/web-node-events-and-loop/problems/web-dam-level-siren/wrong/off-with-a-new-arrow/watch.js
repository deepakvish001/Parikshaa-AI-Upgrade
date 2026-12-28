export function setWatch(dam) {
  dam.on("level", (metres) => {
    console.log(`noted: ${metres} m`);
  });

  const keeper = (metres) => {
    console.log(`keeper hears: ${metres} m`);
  };
  dam.on("level", keeper);
  dam.on("shift-over", () => {
    dam.off("level", (metres) => console.log(`keeper hears: ${metres} m`));
  });

  dam.once("danger", (metres) => {
    console.log(`siren: ${metres} m`);
    dam.emit("open-gates", metres);
  });
}
