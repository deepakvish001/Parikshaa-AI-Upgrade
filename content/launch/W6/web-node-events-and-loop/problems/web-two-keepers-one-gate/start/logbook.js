// Writing a line by hand takes its time.
export async function write(line) {
  await new Promise((resolve) => setTimeout(resolve, 20));
  console.log(`logbook: ${line}`);
}
