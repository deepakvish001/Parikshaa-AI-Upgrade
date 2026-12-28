export function setWatch(dam) {
  dam.on("level", (metres) => {
    console.log(`noted: ${metres} m`);
  });

  dam.on("danger", (metres) => {
    console.log(`siren: ${metres} m`);
  });
}
