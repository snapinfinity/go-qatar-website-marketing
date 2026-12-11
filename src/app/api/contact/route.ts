import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { checkRateLimit } from "@/lib/rateLimiter";

const RECIPIENT = process.env.CONTACT_EMAIL || "help.goqatar@gmail.com";

function getClientIp(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

const esc = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Site palette: background #0B0C0E, panel #1C1F23, brand #8A1538 → #63152C, accent #E8A0B0.
// Tables + inline styles because email clients ignore most CSS.
const FONT = "Jost, 'Segoe UI', Helvetica, Arial, sans-serif";

function emailLayout(eyebrow: string, heading: string, inner: string, footer: string) {
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark">
<link href="https://fonts.googleapis.com/css2?family=Jost:wght@400;600;700&display=swap" rel="stylesheet">
</head>
<body style="margin:0; padding:0; background:#0B0C0E;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0B0C0E; padding:32px 12px;">
<tr><td align="center">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px; font-family:${FONT};">
    <tr><td style="padding:0 4px 16px;">
      <img src="https://goqatar.app/icon-192.png" width="32" height="32" alt="" style="vertical-align:middle; border-radius:8px;">
      <span style="color:#F4F3F1; font-size:18px; font-weight:600; vertical-align:middle; margin-left:8px;">Go Qatar</span>
    </td></tr>
    <tr><td style="background:#8A1538; background-image:linear-gradient(135deg,#8A1538,#63152C); border-radius:16px 16px 0 0; padding:28px 28px 24px;">
      <p style="margin:0 0 8px; color:#E8A0B0; font-size:11px; font-weight:600; letter-spacing:2.5px; text-transform:uppercase;">${eyebrow}</p>
      <h1 style="margin:0; color:#F4F3F1; font-size:26px; line-height:1.2; font-weight:700;">${heading}</h1>
    </td></tr>
    <tr><td style="background:#1C1F23; border:1px solid rgba(255,255,255,0.08); border-top:0; border-radius:0 0 16px 16px; padding:28px; color:rgba(255,255,255,0.75); font-size:15px; line-height:1.65;">
      ${inner}
    </td></tr>
    <tr><td style="padding:20px 4px; color:rgba(255,255,255,0.35); font-size:12px; line-height:1.6;">${footer}</td></tr>
  </table>
</td></tr>
</table>
</body>
</html>`;
}

const row = (label: string, value: string) =>
  `<tr><td style="color:rgba(255,255,255,0.4); font-size:12px; padding:6px 0; width:84px; vertical-align:top;">${label}</td><td style="color:#F4F3F1; font-size:14px; padding:6px 0;">${value}</td></tr>`;

function createTransporter() {
  return nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });
}

export async function POST(req: NextRequest) {
  // ── Rate limiting ──────────────────────────────────────────
  const ip = getClientIp(req);
  const { allowed, remaining, retryAfterSeconds } = checkRateLimit(ip);

  if (!allowed) {
    const hours = Math.ceil(retryAfterSeconds / 3600);
    return NextResponse.json(
      {
        error: `Too many requests. You can send ${3} messages per hour. Please try again in ${hours} hour${hours !== 1 ? "s" : ""}.`,
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(retryAfterSeconds),
          "X-RateLimit-Remaining": "0",
        },
      }
    );
  }

  // ── Parse + validate ──────────────────────────────────────
  let body: Record<string, string>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { name, email, subject, category, message } = body;

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return NextResponse.json(
      { error: "Name, email, and message are required." },
      { status: 400 }
    );
  }

  // Basic email format check
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
  }

  if (message.trim().length < 10) {
    return NextResponse.json(
      { error: "Message must be at least 10 characters." },
      { status: 400 }
    );
  }

  // ── Send email ────────────────────────────────────────────
  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    return NextResponse.json(
      { error: "Email service is not configured. Please try again later." },
      { status: 503 }
    );
  }

  const transporter = createTransporter();
  const categoryLabel = category || "General";
  const subjectLine = subject?.trim() || `[${categoryLabel}] Message from ${name}`;

  const htmlBody = emailLayout(
    esc(categoryLabel),
    esc(subjectLine),
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:20px;">
      ${row("From", `${esc(name)} &lt;<a href="mailto:${esc(email)}" style="color:#E8A0B0;">${esc(email)}</a>&gt;`)}
      ${row("Category", `<span style="color:#E8A0B0; font-weight:600;">${esc(categoryLabel)}</span>`)}
      ${row("IP", `<span style="color:rgba(255,255,255,0.4); font-size:12px;">${esc(ip)}</span>`)}
    </table>
    <div style="background:#0B0C0E; border:1px solid rgba(255,255,255,0.06); border-radius:12px; padding:18px; color:#e0e0e0; font-size:14px; line-height:1.7; white-space:pre-wrap;">${esc(message)}</div>`,
    `Sent via the goqatar.app website form · ${new Date().toUTCString()}<br>Reply to this email to answer ${esc(name)} directly.`
  );

  try {
    await transporter.sendMail({
      from: `"Go Qatar Website" <${process.env.GMAIL_USER}>`,
      replyTo: `"${name}" <${email}>`,
      to: RECIPIENT,
      subject: `[Go Qatar] [${categoryLabel}] ${subjectLine}`,
      html: htmlBody,
      text: `From: ${name} <${email}>\nCategory: ${categoryLabel}\nSubject: ${subjectLine}\n\n${message}`,
    });

    // Confirmation to the sender. Fixed wording only, never their message, so the
    // form can't be used to mail arbitrary text to someone else's address.
    const firstName = name.trim().split(/\s+/)[0].slice(0, 40);
    const nextStep =
      categoryLabel === "Builder Request"
        ? "Our team will look at your project and reply with a plan and a quote."
        : "Our team will get back to you as soon as possible.";
    try {
      await transporter.sendMail({
        from: `"Go Qatar" <${process.env.GMAIL_USER}>`,
        replyTo: RECIPIENT,
        to: email,
        subject: "We've received your message — Go Qatar",
        text: `Hi ${firstName},\n\nThanks for contacting Go Qatar. We've received your message.\n${nextStep}\n\nYou can reply to this email if you want to add anything.\n\n— The Go Qatar team\nhttps://goqatar.app`,
        html: emailLayout(
          "Message received",
          "We've got your message",
          `<p style="margin:0 0 16px; color:#F4F3F1;">Hi ${esc(firstName)},</p>
          <p style="margin:0 0 16px;">Thanks for contacting Go Qatar. ${nextStep}</p>
          <p style="margin:0 0 24px;">You can reply to this email if you want to add anything.</p>
          <a href="https://goqatar.app" style="display:inline-block; background:#8A1538; color:#ffffff; text-decoration:none; font-weight:600; padding:12px 22px; border-radius:14px;">Visit goqatar.app</a>
          <p style="margin:24px 0 0; color:rgba(255,255,255,0.5);">— The Go Qatar team</p>`,
          "You're receiving this because this address was entered on a form at goqatar.app. If that wasn't you, you can ignore this email."
        ),
      });
    } catch (err) {
      // The team already has the message; a failed confirmation must not report failure.
      console.error("Confirmation email error:", err);
    }

    return NextResponse.json(
      { success: true, remaining },
      { status: 200 }
    );
  } catch (err) {
    console.error("Email send error:", err);
    return NextResponse.json(
      { error: "Failed to send message. Please try again later." },
      { status: 500 }
    );
  }
}
