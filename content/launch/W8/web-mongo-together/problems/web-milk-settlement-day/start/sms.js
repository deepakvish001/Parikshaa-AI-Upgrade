// Sends the SMS to the member. Here it is a line in the log.
// An SMS that has gone out cannot be called back.
export function sendSms(payment) {
  console.log(`SMS ${payment.member}: payment ${payment._id}, ${payment.paise} paise`);
}
