export const smsLink = (number: string, message: string) => {
   return `sms:${number}?body=${encodeURIComponent(message)}`;
}