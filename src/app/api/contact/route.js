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
    <div style="margin:0;padding:24px 16px;background:#f4f7fb;font-family:Segoe UI,Arial,sans-serif;color:#1f2937;">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;box-shadow:0 4px 6px rgba(0,0,0,0.05);">
        <tr>
          <td style="padding:32px 24px;background:rgb(17, 208, 158);color:#ffffff;text-align:center;">
            <p style="margin:0 0 8px;font-size:14px;letter-spacing:0.05em;text-transform:uppercase;font-weight:600;opacity:0.9;">New Website Inquiry</p>
            <h1 style="margin:0;font-size:24px;line-height:1.3;font-weight:700;">${WEBSITE_NAME} Contact Form</h1>
          </td>
        </tr>
        <tr>
          <td style="padding:32px 24px;">
            <p style="margin:0 0 24px;font-size:16px;line-height:1.6;color:#374151;">A new lead has submitted a message via your contact form.</p>
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
              <tr>
                <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;width:30%;font-weight:600;color:#111827;font-size:15px;">Name</td>
                <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;color:#374151;font-size:15px;">${safeName}</td>
              </tr>
              <tr>
                <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;font-weight:600;color:#111827;font-size:15px;">Email</td>
                <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;color:#374151;font-size:15px;"><a href="mailto:${safeEmail}" style="color:rgb(17, 208, 158);text-decoration:none;font-weight:500;">${safeEmail}</a></td>
              </tr>
              <tr>
                <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;font-weight:600;color:#111827;font-size:15px;">Phone</td>
                <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;color:#374151;font-size:15px;">${safePhone}</td>
              </tr>
              <tr>
                <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;font-weight:600;color:#111827;font-size:15px;">Subject</td>
                <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;color:#374151;font-size:15px;">${safeSubject}</td>
              </tr>
              <tr>
                <td colspan="2" style="padding:16px 0 8px;font-weight:600;color:#111827;font-size:15px;">Message</td>
              </tr>
              <tr>
                <td colspan="2" style="padding:16px;background:#f8fafc;border:1px solid #e5e7eb;border-radius:8px;color:#374151;font-size:15px;line-height:1.6;">${safeMessage}</td>
              </tr>
            </table>
            <p style="margin:24px 0 0;font-size:13px;color:#6b7280;text-align:center;">Submitted: ${escapeHtml(submittedAt)}</p>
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
    <div style="margin:0;padding:24px 16px;background:#f4f7fb;font-family:Segoe UI,Arial,sans-serif;color:#1f2937;">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;box-shadow:0 4px 6px rgba(0,0,0,0.05);">
        <tr>
          <td style="padding:32px 24px;background:rgb(17, 208, 158);color:#ffffff;text-align:center;">
            <p style="margin:0 0 8px;font-size:14px;letter-spacing:0.05em;text-transform:uppercase;font-weight:600;opacity:0.9;">Message Received</p>
            <h1 style="margin:0;font-size:24px;line-height:1.3;font-weight:700;">Thanks for reaching out to ${WEBSITE_NAME}</h1>
          </td>
        </tr>
        <tr>
          <td style="padding:32px 24px;">
            <p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:#374151;">Hi <strong>${safeName}</strong>,</p>
            <p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:#374151;">Thank you for contacting us regarding <strong>${safeSubject}</strong>. Our software team has received your message and will review it shortly.</p>
            <p style="margin:0 0 24px;font-size:16px;line-height:1.6;color:#374151;">You can expect a response from us within 1 business day. If your request is urgent, mention it in a follow-up email and we will prioritize it.</p>
            
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
              <tr>
                <td style="padding:16px;border-radius:8px;background:#f0fdf9;border:1px solid #ccfbf1;color:#115e59;font-size:15px;line-height:1.6;text-align:center;">
                  We build high-performance software products across web, mobile, cloud, DevOps, and AI-powered platforms.
                </td>
              </tr>
            </table>

            <p style="margin:24px 0 0;font-size:16px;line-height:1.6;color:#374151;">Best Regards,<br /><strong style="color:rgb(17, 208, 158);">${WEBSITE_NAME} Team</strong></p>
          </td>
        </tr>
        <tr>
          <td style="padding:20px 24px;font-size:13px;color:#6b7280;line-height:1.5;text-align:center;background:#f8fafc;border-top:1px solid #e5e7eb;">
            This is an automated confirmation email. Please do not reply directly to this message.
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
