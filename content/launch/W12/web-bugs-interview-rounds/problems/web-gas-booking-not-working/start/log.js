// Only the first four and the last three signs of a phone number go into the log.
function masked(phone) {
  const text = String(phone ?? "");
  return text.length < 10 ? text : `${text.slice(0, 4)}..${text.slice(-3)}`;
}

// One line for each request of the forms: when, what was typed, and the answer's status.
export function logRequests(req, res, next) {
  res.on("finish", () => {
    const time = new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata" });
    const { consumerNo = "", phone } = req.body ?? {};
    console.log(`${time}  ${req.method} ${req.originalUrl}  no="${consumerNo}" phone="${masked(phone)}"  ${res.statusCode}`);
  });
  next();
}
