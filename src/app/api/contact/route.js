import nodemailer from "nodemailer";

const SMTP_HOST = process.env.SMTP_HOST || "smtp.gmail.com";
const SMTP_PORT = Number(process.env.SMTP_PORT || 465);
const SMTP_USER = process.env.SMTP_USER;
const SMTP_PASS = process.env.SMTP_PASS;
const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL || SMTP_USER;
const WEBSITE_NAME = process.env.CONTACT_WEBSITE_NAME || "QubarTech";

function escapeHtml(value = "") {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isValidEmail(email = "") {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function buildLeadNotificationTemplate({ fromName, email, phone, subject, message }) {
  const safeName = escapeHtml(fromName);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone || "Not provided");
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");
  const submittedAt = new Date().toLocaleString("en-US", { dateStyle: "full", timeStyle: "short" });

  return `
    <div style="margin:0;padding:24px;background:#f4f7fb;font-family:Segoe UI,Arial,sans-serif;color:#1f2937;">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:680px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e5e7eb;">
        <tr>
          <td style="padding:28px 28px 20px;background:linear-gradient(135deg,#0a5cf5,#1e88e5);color:#ffffff;">
            <p style="margin:0 0 8px;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;opacity:0.9;">New Website Inquiry</p>
            <h1 style="margin:0;font-size:26px;line-height:1.2;">${WEBSITE_NAME} Contact Form</h1>
          </td>
        </tr>
        <tr>
          <td style="padding:24px 28px;">
            <p style="margin:0 0 18px;font-size:15px;line-height:1.6;color:#374151;">A new lead submitted your contact form. Reply promptly to improve conversion.</p>
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:separate;border-spacing:0 10px;">
              <tr>
                <td style="width:140px;font-weight:700;color:#111827;">Name</td>
                <td style="color:#374151;">${safeName}</td>
              </tr>
              <tr>
                <td style="width:140px;font-weight:700;color:#111827;">Email</td>
                <td style="color:#374151;"><a href="mailto:${safeEmail}" style="color:#0a5cf5;text-decoration:none;">${safeEmail}</a></td>
              </tr>
              <tr>
                <td style="width:140px;font-weight:700;color:#111827;">Phone</td>
                <td style="color:#374151;">${safePhone}</td>
              </tr>
              <tr>
                <td style="width:140px;font-weight:700;color:#111827;">Subject</td>
                <td style="color:#374151;">${safeSubject}</td>
              </tr>
              <tr>
                <td style="width:140px;font-weight:700;color:#111827;vertical-align:top;padding-top:4px;">Message</td>
                <td style="color:#374151;line-height:1.7;background:#f8fafc;border:1px solid #e5e7eb;border-radius:10px;padding:12px 14px;">${safeMessage}</td>
              </tr>
            </table>
            <p style="margin:20px 0 0;font-size:13px;color:#6b7280;">Submitted: ${escapeHtml(submittedAt)}</p>
          </td>
        </tr>
      </table>
    </div>
  `;
}

function buildAutoReplyTemplate({ fromName, subject }) {
  const safeName = escapeHtml(fromName);
  const safeSubject = escapeHtml(subject);

  return `
    <div style="margin:0;padding:24px;background:#f4f7fb;font-family:Segoe UI,Arial,sans-serif;color:#1f2937;">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:680px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e5e7eb;">
        <tr>
          <td style="padding:30px 28px;background:linear-gradient(135deg,#111827,#2563eb);color:#ffffff;">
            <p style="margin:0 0 10px;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;opacity:0.88;">Message Received</p>
            <h1 style="margin:0;font-size:26px;line-height:1.25;">Thanks for reaching out to ${WEBSITE_NAME}</h1>
          </td>
        </tr>
        <tr>
          <td style="padding:26px 28px 18px;">
            <p style="margin:0 0 14px;font-size:15px;line-height:1.7;color:#374151;">Hi ${safeName},</p>
            <p style="margin:0 0 14px;font-size:15px;line-height:1.7;color:#374151;">Thank you for contacting us regarding <strong>${safeSubject}</strong>. Our software team has received your message and will review it shortly.</p>
            <p style="margin:0 0 14px;font-size:15px;line-height:1.7;color:#374151;">You can expect a response from us within 1 business day. If your request is urgent, mention it in a follow-up email and we will prioritize it.</p>
            <div style="margin:22px 0;padding:14px 16px;border-radius:10px;background:#eef4ff;border:1px solid #dbeafe;color:#1e3a8a;font-size:14px;line-height:1.6;">
              We build high-performance software products across web, mobile, cloud, DevOps, and AI-powered platforms.
            </div>
            <p style="margin:0 0 16px;font-size:15px;line-height:1.7;color:#374151;">Regards,<br /><strong>${WEBSITE_NAME} Team</strong></p>
          </td>
        </tr>
        <tr>
          <td style="padding:16px 28px 26px;font-size:12px;color:#6b7280;line-height:1.6;border-top:1px solid #f1f5f9;">
            This is an automated confirmation email. Please do not reply to this message.
          </td>
        </tr>
      </table>
    </div>
  `;
}

export async function POST(request) {
  try {
    if (!SMTP_USER || !SMTP_PASS || !CONTACT_TO_EMAIL) {
      return Response.json(
        {
          success: false,
          error: "Email server is not configured. Please set SMTP env variables.",
        },
        { status: 500 }
      );
    }

    const body = await request.json();
    const fromName = (body.from_name || "").trim();
    const email = (body.email || "").trim();
    const phone = (body.phone || "").trim();
    const subject = (body.subject || "").trim();
    const message = (body.message || "").trim();

    if (!fromName || !email || !subject || !message) {
      return Response.json(
        {
          success: false,
          error: "Name, email, subject, and message are required.",
        },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return Response.json(
        {
          success: false,
          error: "Please provide a valid email address.",
        },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: SMTP_PORT,
      secure: SMTP_PORT === 465,
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
    });

    await transporter.verify();

    await transporter.sendMail({
      from: `QubarTech Website <${SMTP_USER}>`,
      to: CONTACT_TO_EMAIL,
      replyTo: email,
      subject: `[New Lead] ${subject}`,
      html: buildLeadNotificationTemplate({
        fromName,
        email,
        phone,
        subject,
        message,
      }),
      text: `New contact form submission\n\nName: ${fromName}\nEmail: ${email}\nPhone: ${phone || "Not provided"}\nSubject: ${subject}\n\nMessage:\n${message}`,
    });

    await transporter.sendMail({
      from: `QubarTech Team <${SMTP_USER}>`,
      to: email,
      subject: "We received your message | QubarTech",
      html: buildAutoReplyTemplate({ fromName, subject }),
      text: `Hi ${fromName},\n\nThanks for contacting QubarTech about "${subject}". We received your message and will respond within 1 business day.\n\nRegards,\nQubarTech Team`,
    });

    return Response.json({
      success: true,
      message: "Message sent successfully.",
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return Response.json(
      {
        success: false,
        error: "Unable to send message right now. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}
