export async function tryAgain(job) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await job();
    } catch (error) {
      if (error.code !== "BUSY" || attempt === 3) throw error;
    }
    await setTimeout(() => {}, 50);
  }
}
