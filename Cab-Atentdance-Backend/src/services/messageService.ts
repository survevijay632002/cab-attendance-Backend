import twilio from "twilio";

const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_TOKEN);

export const sendWhatsApp = async (to: string, body: string) => {
  return client.messages.create({
    from: "whatsapp:+14155238886", // Twilio sandbox number
    to: `whatsapp:+91${to}`, // user cha number
    body,
  });
};
