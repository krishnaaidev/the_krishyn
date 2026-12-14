import { Resend } from "resend";

interface EnquiryNotificationPayload {
  id: string;
  name: string;
  email: string;
  company?: string;
  service: string;
  budget?: string;
  timeline?: string;
  description: string;
  referenceUrl?: string;
  toEmail: string;
}

export async function sendEnquiryNotification(
  payload: EnquiryNotificationPayload
): Promise<{ sent: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { sent: false, error: "RESEND_API_KEY is not configured." };
  }

  const fromEmail =
    process.env.RESEND_FROM_EMAIL || "The Krishyn <onboarding@resend.dev>";

  const resend = new Resend(apiKey);

  try {
    await resend.emails.send({
      from: fromEmail,
      to: payload.toEmail,
      replyTo: payload.email,
      subject: `New Project Enquiry: ${payload.service} — ${payload.name}`,
      html: `
        <div style="font-family: Inter, Arial, sans-serif; background:#0B0B0D; color:#F5F3EF; padding:32px; border-radius:12px;">
          <p style="color:#C5F467; font-size:12px; letter-spacing:2px; text-transform:uppercase; margin:0 0 8px;">THE KRISHYN — NEW ENQUIRY</p>
          <h1 style="font-size:24px; margin:0 0 20px;">${escapeHtml(payload.name)}</h1>
          <table style="width:100%; border-collapse:collapse; font-size:14px;">
            <tr><td style="padding:8px 0; color:#8C8C94;">Email</td><td style="padding:8px 0;">${escapeHtml(payload.email)}</td></tr>
            <tr><td style="padding:8px 0; color:#8C8C94;">Company</td><td style="padding:8px 0;">${escapeHtml(payload.company || "—")}</td></tr>
            <tr><td style="padding:8px 0; color:#8C8C94;">Service</td><td style="padding:8px 0; color:#C5F467;">${escapeHtml(payload.service)}</td></tr>
            <tr><td style="padding:8px 0; color:#8C8C94;">Budget</td><td style="padding:8px 0;">${escapeHtml(payload.budget || "—")}</td></tr>
            <tr><td style="padding:8px 0; color:#8C8C94;">Timeline</td><td style="padding:8px 0;">${escapeHtml(payload.timeline || "—")}</td></tr>
            <tr><td style="padding:8px 0; color:#8C8C94;">Reference</td><td style="padding:8px 0;">${escapeHtml(payload.referenceUrl || "—")}</td></tr>
          </table>
          <div style="margin-top:20px; padding:16px; background:#171719; border-radius:8px;">
            <p style="margin:0 0 8px; color:#8C8C94; font-size:12px; text-transform:uppercase;">Project Description</p>
            <p style="margin:0; line-height:1.6; white-space:pre-wrap;">${escapeHtml(payload.description)}</p>
          </div>
          <p style="margin-top:20px; font-size:12px; color:#8C8C94;">Enquiry ID: ${escapeHtml(payload.id)}</p>
        </div>
      `,
    });

    // Best-effort confirmation auto-reply to client
    await resend.emails
      .send({
        from: fromEmail,
        to: payload.email,
        replyTo: payload.toEmail,
        subject: "We received your project enquiry — THE KRISHYN",
        html: `
          <div style="font-family: Inter, Arial, sans-serif; background:#0B0B0D; color:#F5F3EF; padding:32px; border-radius:12px;">
            <p style="color:#C5F467; font-size:12px; letter-spacing:2px; text-transform:uppercase; margin:0 0 8px;">THE KRISHYN.</p>
            <h1 style="font-size:22px; margin:0 0 14px;">Thank you, ${escapeHtml(payload.name)}.</h1>
            <p style="color:#8C8C94; line-height:1.6; margin:0 0 16px;">
              We have received your enquiry for <strong style="color:#F5F3EF;">${escapeHtml(payload.service)}</strong> and will review it shortly.
            </p>
            <p style="color:#8C8C94; font-size:13px; margin:0;">
              Beyond Code. Beyond Creativity.<br/>
              <span style="color:#C5F467;">${escapeHtml(payload.toEmail)}</span>
            </p>
          </div>
        `,
      })
      .catch(() => {});

    return { sent: true };
  } catch (err) {
    return {
      sent: false,
      error: err instanceof Error ? err.message : "Failed to send email.",
    };
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
