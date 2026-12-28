import { bus } from "./day.js";
import { sendSms } from "./sms.js";

export function tellWhenReady() {
  bus.removeAllListeners("ready");
  bus.on("ready", (token) => {
    const plates = token.plates === 1 ? "1 plate" : `${token.plates} plates`;
    sendSms(token.phone, `Token ${token.no}: ${plates} of prasad ready at the counter. Shri Annakshetra`);
  });
}
