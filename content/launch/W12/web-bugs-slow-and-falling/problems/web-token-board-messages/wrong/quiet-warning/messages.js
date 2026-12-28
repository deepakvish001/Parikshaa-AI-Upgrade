import { bus } from "./day.js";
import { sendSms } from "./sms.js";

bus.setMaxListeners(0);

export function tellWhenReady(no) {
  bus.on("ready", (token) => {
    if (token.no !== no) return;
    const plates = token.plates === 1 ? "1 plate" : `${token.plates} plates`;
    sendSms(token.phone, `Token ${token.no}: ${plates} of prasad ready at the counter. Shri Annakshetra`);
  });
}
