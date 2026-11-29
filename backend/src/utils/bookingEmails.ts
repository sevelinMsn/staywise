import { sendEmail } from "../lib/mailjet";

type BookingEmailData = {
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  checkIn: Date;
  checkOut: Date;
  guests: number;
  nights: number;
  totalPrice: number;
  status: string;
  accommodationName: string;
  accommodationLocation: string;
  landlordName?: string | null;
  landlordEmail?: string | null;
};

function formatDate(value: Date) {
  return value.toISOString().slice(0, 10);
}

function formatRwf(amount: number) {
  return `RWF ${Math.round(Number(amount)).toLocaleString("en-US")}`;
}

function bookingSummary(data: BookingEmailData) {
  return [
    `Property: ${data.accommodationName}`,
    `Location: ${data.accommodationLocation}`,
    `Guest: ${data.guestName}`,
    `Email: ${data.guestEmail}`,
    `Phone: ${data.guestPhone}`,
    `Check-in: ${formatDate(data.checkIn)}`,
    `Check-out: ${formatDate(data.checkOut)}`,
    `Guests: ${data.guests}`,
    `Nights: ${data.nights}`,
    `Total: ${formatRwf(data.totalPrice)}`,
    `Status: ${data.status}`,
  ].join("\n");
}

function bookingHtml(title: string, intro: string, data: BookingEmailData) {
  return `
    <div style="font-family: Arial, sans-serif; color: #172554; line-height: 1.5;">
      <h2 style="margin-bottom: 8px;">${title}</h2>
      <p>${intro}</p>
      <table style="border-collapse: collapse; margin-top: 16px;">
        <tr><td style="padding: 4px 12px 4px 0;"><strong>Property</strong></td><td>${data.accommodationName}</td></tr>
        <tr><td style="padding: 4px 12px 4px 0;"><strong>Location</strong></td><td>${data.accommodationLocation}</td></tr>
        <tr><td style="padding: 4px 12px 4px 0;"><strong>Guest</strong></td><td>${data.guestName}</td></tr>
        <tr><td style="padding: 4px 12px 4px 0;"><strong>Phone</strong></td><td>${data.guestPhone}</td></tr>
        <tr><td style="padding: 4px 12px 4px 0;"><strong>Check-in</strong></td><td>${formatDate(data.checkIn)}</td></tr>
        <tr><td style="padding: 4px 12px 4px 0;"><strong>Check-out</strong></td><td>${formatDate(data.checkOut)}</td></tr>
        <tr><td style="padding: 4px 12px 4px 0;"><strong>Guests</strong></td><td>${data.guests}</td></tr>
        <tr><td style="padding: 4px 12px 4px 0;"><strong>Nights</strong></td><td>${data.nights}</td></tr>
        <tr><td style="padding: 4px 12px 4px 0;"><strong>Total</strong></td><td>${formatRwf(data.totalPrice)}</td></tr>
        <tr><td style="padding: 4px 12px 4px 0;"><strong>Status</strong></td><td>${data.status}</td></tr>
      </table>
      <p style="margin-top: 20px; color: #64748b; font-size: 13px;">StayWise · Rwanda · Prices in RWF</p>
    </div>
  `;
}

export async function sendBookingRequestedEmails(data: BookingEmailData) {
  const summary = bookingSummary(data);

  await sendEmail({
    to: [{ Email: data.guestEmail, Name: data.guestName }],
    subject: `StayWise booking request received · ${data.accommodationName}`,
    text: `Hello ${data.guestName},\n\nWe received your booking request.\n\n${summary}\n\nThe property owner will confirm or cancel it soon.\n\nStayWise`,
    html: bookingHtml(
      "Booking request received",
      `Hello ${data.guestName}, we received your booking request. The property owner will confirm or cancel it soon.`,
      data
    ),
  });

  if (data.landlordEmail) {
    await sendEmail({
      to: [{ Email: data.landlordEmail, Name: data.landlordName || "Property owner" }],
      subject: `New StayWise booking request · ${data.accommodationName}`,
      text: `Hello,\n\nA guest requested a stay at ${data.accommodationName}.\n\n${summary}\n\nPlease log in to StayWise to confirm or cancel this request.`,
      html: bookingHtml(
        "New booking request",
        `A guest requested a stay at <strong>${data.accommodationName}</strong>. Please log in to StayWise to confirm or cancel it.`,
        data
      ),
    });
  }
}

export async function sendBookingStatusEmail(data: BookingEmailData) {
  const summary = bookingSummary(data);
  const confirmed = data.status === "CONFIRMED";
  const cancelled = data.status === "CANCELLED";

  if (!confirmed && !cancelled) {
    return;
  }

  const title = confirmed ? "Booking confirmed" : "Booking cancelled";
  const intro = confirmed
    ? `Hello ${data.guestName}, your booking has been confirmed. Those dates are now reserved for you.`
    : `Hello ${data.guestName}, your booking request was cancelled.`;

  await sendEmail({
    to: [{ Email: data.guestEmail, Name: data.guestName }],
    subject: `StayWise ${title.toLowerCase()} · ${data.accommodationName}`,
    text: `${intro}\n\n${summary}\n\nStayWise`,
    html: bookingHtml(title, intro, data),
  });
}
