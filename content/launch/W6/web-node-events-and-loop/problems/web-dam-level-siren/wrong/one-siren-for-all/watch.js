let sounded = false;

export function setWatch(dam) {
  dam.on("level", (metres) => {
    console.log(`noted: ${metres} m`);
  });

  const keeper = (metres) => {
    console.log(`keeper hears: ${metres} m`);
  };
  dam.on("level", keeper);
  dam.on("shift-over", () => {
    dam.off("level", keeper);
  });

  dam.on("danger", (metres) => {
    if (sounded) return;
    sounded = true;
    console.log(`siren: ${metres} m`);
    dam.emit("open-gates", metres);
  });
}
