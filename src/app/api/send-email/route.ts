import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const { name, email, subject, message } = await request.json();

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    // Validate env vars are actually set
    const gmailUser = process.env.GMAIL_USER;
    const gmailPass = process.env.GMAIL_APP_PASSWORD;

    if (!gmailUser || !gmailPass || gmailPass === "your_gmail_app_password_here") {
      console.error("❌ Email env vars not configured. Set GMAIL_USER and GMAIL_APP_PASSWORD in .env.local");
      return NextResponse.json(
        { error: "Email service not configured. Please contact the site owner directly at kanse.pd@gmail.com" },
        { status: 503 }
      );
    }

    // Create transporter with explicit SMTP settings for Gmail
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,            // true for port 465
      auth: {
        user: gmailUser,
        pass: gmailPass,       // this MUST be a Gmail App Password, NOT your normal password
      },
    });

    // Verify the connection before sending
    await transporter.verify();

    // Send the email
    await transporter.sendMail({
      from: `"Portfolio Contact" <${gmailUser}>`,
      to: "kanse.pd@gmail.com",
      replyTo: `"${name}" <${email}>`,
      subject: `[Portfolio] ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family:'Helvetica Neue',Arial,sans-serif;max-width:580px;margin:0 auto;background:#f8f8f8;padding:0;border-radius:16px;overflow:hidden;">
          <div style="background:linear-gradient(135deg,#7c3aed,#2563eb);padding:28px 32px;">
            <h2 style="color:#fff;margin:0;font-size:20px;font-weight:700;">New Portfolio Message 💬</h2>
            <p style="color:rgba(255,255,255,0.8);margin:4px 0 0;font-size:14px;">Someone reached out via your contact form.</p>
          </div>
          <div style="padding:28px 32px;background:#ffffff;">
            <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">
              <tr>
                <td style="padding:10px 0;color:#6b7280;font-size:13px;width:90px;vertical-align:top;font-weight:600;text-transform:uppercase;letter-spacing:.04em;">From</td>
                <td style="padding:10px 0;color:#18181b;font-size:15px;font-weight:600;">${name}</td>
              </tr>
              <tr style="border-top:1px solid #f1f1f3;">
                <td style="padding:10px 0;color:#6b7280;font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:.04em;">Email</td>
                <td style="padding:10px 0;color:#18181b;font-size:15px;"><a href="mailto:${email}" style="color:#7c3aed;text-decoration:none;">${email}</a></td>
              </tr>
              <tr style="border-top:1px solid #f1f1f3;">
                <td style="padding:10px 0;color:#6b7280;font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:.04em;">Subject</td>
                <td style="padding:10px 0;color:#18181b;font-size:15px;">${subject}</td>
              </tr>
            </table>

            <div style="background:#f8f8f8;border-radius:10px;padding:18px 20px;border-left:4px solid #7c3aed;">
              <p style="color:#6b7280;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;margin:0 0 8px;">Message</p>
              <p style="color:#18181b;line-height:1.7;margin:0;font-size:15px;">${message.replace(/\n/g, "<br/>")}</p>
            </div>
          </div>
          <div style="padding:16px 32px;background:#f8f8f8;border-top:1px solid #e4e4e7;">
            <p style="color:#a1a1aa;font-size:12px;margin:0;">
              Sent from your portfolio contact form · <a href="mailto:${email}" style="color:#7c3aed;text-decoration:none;">Reply directly to ${name}</a>
            </p>
          </div>
        </div>
      `,
    });

    console.log(`✅ Email sent successfully from ${email}`);
    return NextResponse.json({ success: true });

  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : String(error);
    console.error("❌ Email send error:", msg);
    return NextResponse.json(
      { error: `Failed to send email: ${msg}` },
      { status: 500 }
    );
  }
}
