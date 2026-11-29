import Mailjet from "node-mailjet";

type EmailAddress = {
  Email: string;
  Name?: string;
};

type SendEmailInput = {
  to: EmailAddress[];
  subject: string;
  text: string;
  html: string;
};

export function isMailjetConfigured() {
  return Boolean(
    process.env.MAILJET_API_KEY &&
      process.env.MAILJET_API_SECRET &&
      process.env.MAILJET_FROM_EMAIL
  );
}

function getClient() {
  const apiKey = process.env.MAILJET_API_KEY;
  const apiSecret = process.env.MAILJET_API_SECRET;

  if (!apiKey || !apiSecret) {
    return null;
  }

  return Mailjet.apiConnect(apiKey, apiSecret);
}

export async function sendEmail(input: SendEmailInput) {
  if (!isMailjetConfigured()) {
    console.warn("Mailjet is not configured. Skipping email:", input.subject);
    return { sent: false, reason: "not_configured" as const };
  }

  const client = getClient();
  if (!client) {
    return { sent: false, reason: "not_configured" as const };
  }

  const fromEmail = process.env.MAILJET_FROM_EMAIL as string;
  const fromName = process.env.MAILJET_FROM_NAME || "StayWise";

  try {
    await client.post("send", { version: "v3.1" }).request({
      Messages: [
        {
          From: { Email: fromEmail, Name: fromName },
          To: input.to,
          Subject: input.subject,
          TextPart: input.text,
          HTMLPart: input.html,
        },
      ],
    });

    return { sent: true as const };
  } catch (error) {
    console.error("Mailjet send failed:", error);
    return { sent: false, reason: "send_failed" as const };
  }
}
