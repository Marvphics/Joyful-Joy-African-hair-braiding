import { Resend } from "resend";
import { env, isEmailConfigured } from "@/lib/env";
import type { AppointmentRecord, SalonSettings } from "@/lib/types";
import {
  formatDateTimeInZone,
  formatDuration,
  formatPrice,
  shortReference,
} from "@/lib/format";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function shell(title: string, body: string, settings: SalonSettings) {
  return `<!doctype html>
<html lang="en">
  <body style="margin:0;background:#f6f0e6;padding:32px 16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;color:#251b16;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;background:#fbf7f0;border:1px solid #ddcfbd;">
      <tr>
        <td style="padding:28px 32px;border-bottom:1px solid #ddcfbd;">
          <div style="font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#a34b2a;font-weight:700;">Joyful Joy</div>
          <div style="font-size:15px;color:#6d5b50;margin-top:4px;">African Hair Braiding · East Orange, NJ</div>
        </td>
      </tr>
      <tr>
        <td style="padding:32px;">
          <h1 style="margin:0 0 18px;font-family:Georgia,'Times New Roman',serif;font-size:27px;line-height:1.15;font-weight:500;">${escapeHtml(title)}</h1>
          ${body}
        </td>
      </tr>
      <tr>
        <td style="padding:20px 32px;border-top:1px solid #ddcfbd;font-size:12px;line-height:1.7;color:#6d5b50;">
          Joyful Joy African Hair Braiding · ${escapeHtml(settings.phone)}<br />
          This is an automated confirmation. Need to change something? Call the salon.
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function detailRows(appointment: AppointmentRecord, settings: SalonSettings) {
  const rows = [
    ["Style", appointment.serviceNameSnapshot],
    [
      "When",
      formatDateTimeInZone(appointment.startAt, settings.timezone),
    ],
    ["Estimated time", formatDuration(
      Math.round(
        (new Date(appointment.endAt).getTime() -
          new Date(appointment.startAt).getTime()) /
          60000,
      ),
    )],
    [
      "Price",
      formatPrice(appointment.priceSnapshot, appointment.currencySnapshot),
    ],
    ["Reference", shortReference(appointment.id)],
  ];
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 22px;border-collapse:collapse;">
    ${rows
      .map(
        ([label, value]) => `<tr>
          <td style="padding:9px 0;border-bottom:1px solid #ece3d6;font-size:12px;text-transform:uppercase;letter-spacing:.12em;color:#6d5b50;width:38%;">${escapeHtml(label)}</td>
          <td style="padding:9px 0;border-bottom:1px solid #ece3d6;font-size:15px;">${escapeHtml(value)}</td>
        </tr>`,
      )
      .join("")}
  </table>`;
}

export async function sendBookingEmails(
  appointment: AppointmentRecord,
  settings: SalonSettings,
) {
  if (!isEmailConfigured) {
    console.info(
      `[email] Resend not configured. Booking ${shortReference(appointment.id)} for ${appointment.customerEmail} was saved.`,
    );
    return;
  }

  const resend = new Resend(env.resendApiKey);
  const when = formatDateTimeInZone(appointment.startAt, settings.timezone);

  const customerBody = `
    <p style="margin:0 0 16px;font-size:15px;line-height:1.7;color:#4b3d35;">
      Hi ${escapeHtml(appointment.customerName.split(" ")[0] || "there")}, your appointment is confirmed. We have saved the details below.
    </p>
    ${detailRows(appointment, settings)}
    <p style="margin:0 0 12px;font-size:14px;line-height:1.7;color:#4b3d35;">
      Please arrive with clean, detangled hair and no heavy products. If you have a reference photo, bring it with you. Your stylist will confirm length, size and timing at the start of the appointment.
    </p>
    <p style="margin:0;font-size:14px;line-height:1.7;color:#4b3d35;">
      To reschedule or cancel, call <a href="tel:${escapeHtml(settings.phone)}" style="color:#a34b2a;">${escapeHtml(settings.phone)}</a> as soon as you can. We look forward to seeing you.
    </p>`;

  const salonBody = `
    <p style="margin:0 0 16px;font-size:15px;line-height:1.7;color:#4b3d35;">
      A new booking came in through the website.
    </p>
    ${detailRows(appointment, settings)}
    <p style="margin:0;font-size:14px;line-height:1.7;color:#4b3d35;">
      ${escapeHtml(appointment.customerName)}<br />
      <a href="mailto:${escapeHtml(appointment.customerEmail)}" style="color:#a34b2a;">${escapeHtml(appointment.customerEmail)}</a><br />
      <a href="tel:${escapeHtml(appointment.customerPhone)}" style="color:#a34b2a;">${escapeHtml(appointment.customerPhone)}</a>
    </p>
    ${
      appointment.customerNotes
        ? `<p style="margin:18px 0 0;padding:14px 16px;background:#f6f0e6;border-left:3px solid #a34b2a;font-size:14px;line-height:1.7;color:#4b3d35;"><strong>Notes:</strong> ${escapeHtml(appointment.customerNotes)}</p>`
        : ""
    }`;

  const results = await Promise.allSettled([
    resend.emails.send({
      from: env.emailFrom,
      to: appointment.customerEmail,
      subject: `Your Joyful Joy appointment — ${when}`,
      html: shell("Your appointment is confirmed", customerBody, settings),
    }),
    env.salonNotificationEmail
      ? resend.emails.send({
          from: env.emailFrom,
          to: env.salonNotificationEmail,
          replyTo: appointment.customerEmail,
          subject: `New booking: ${appointment.serviceNameSnapshot} — ${when}`,
          html: shell("New booking", salonBody, settings),
        })
      : Promise.resolve(null),
  ]);

  results.forEach((result) => {
    if (result.status === "rejected") {
      console.error("[email] Failed to send:", result.reason);
    } else if (result.value && "error" in result.value && result.value.error) {
      console.error("[email] Resend error:", result.value.error);
    }
  });
}
