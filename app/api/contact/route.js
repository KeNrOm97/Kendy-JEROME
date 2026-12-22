import { Resend } from "resend";
import { handleContact } from "./handler.js";

function sendEmail(apiKey, payload) {
  return new Resend(apiKey).emails.send(payload);
}

export async function POST(request) {
  return handleContact(request, { sendEmail, apiKey: process.env.RESEND_API_KEY });
}
