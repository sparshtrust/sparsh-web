import nodemailer from "nodemailer";
import { createClient } from "next-sanity";
import { validateContact } from "@/lib/contact-validation";
import { inquiryEmail, logoAttachment, thankYouEmail } from "@/lib/email/contact-emails";
import { apiVersion, dataset, projectId } from "@/sanity/env";
import { getSiteContact } from "@/sanity/lib/siteContact";

export const runtime = "nodejs"; // nodemailer needs Node, not the edge runtime

const RECAPTCHA_ACTION = "contact";
const MIN_SCORE = Number(process.env.RECAPTCHA_MIN_SCORE ?? 0.5);

/** Asks Google whether the v3 token is genuine, for this action, and human enough. */
async function verifyRecaptcha(token, ip) {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret || !token) return false;
  try {
    const params = new URLSearchParams({ secret, response: token });
    if (ip) params.set("remoteip", ip);
    const res = await fetch("https://www.google.com/recaptcha/api/siteverify", { method: "POST", body: params });
    const data = await res.json();
    return Boolean(data.success && data.action === RECAPTCHA_ACTION && data.score >= MIN_SCORE);
  } catch {
    return false;
  }
}

/**
 * Emails the team (CONTACT_TO_EMAIL) and sends the visitor a thank-you, over SMTP.
 * Returns false when SMTP is not configured. Only the team email decides success; a failed thank-you is just logged.
 */
async function sendEmails(msg) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, CONTACT_TO_EMAIL } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_TO_EMAIL) return false;
  const port = Number(SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465, // 465 = TLS from the start; 587 = STARTTLS
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  const from = SMTP_FROM || `"Sparsh" <${SMTP_USER}>`;
  const visitor = `"${msg.name.replace(/"/g, "")}" <${msg.email}>`;

  await transporter.sendMail({ from, to: CONTACT_TO_EMAIL, replyTo: visitor, attachments: [logoAttachment], ...inquiryEmail(msg) });

  try {
    const { email } = await getSiteContact();
    await transporter.sendMail({ from, to: visitor, replyTo: email, attachments: [logoAttachment], ...thankYouEmail(msg, email) });
  } catch (err) {
    console.error("Contact thank-you email failed:", err);
  }
  return true;
}

/** Keeps a copy as a "Contact message" document in Sanity. Returns false when no write token is set. */
async function saveToSanity(msg) {
  const token = process.env.SANITY_WRITE_TOKEN;
  if (!token || !projectId) return false;
  const client = createClient({ projectId, dataset, apiVersion, token, useCdn: false });
  await client.create({ _type: "contactMessage", ...msg, submittedAt: new Date().toISOString() });
  return true;
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Hidden "website" field: real visitors leave it empty, bots fill it. Pretend success so they do not retry.
  if (body.website) return Response.json({ ok: true });

  const errors = validateContact(body);
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 422 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (!(await verifyRecaptcha(body.recaptchaToken, ip))) {
    return Response.json({ ok: false, error: "Spam check failed. Please try again." }, { status: 403 });
  }

  const msg = {
    name: body.name.trim(),
    email: body.email.trim(),
    phone: body.phone,
    purpose: body.purpose,
    message: (body.message || "").trim(),
  };

  // Email is the main delivery; Sanity is a backup copy. Succeed if at least one worked.
  const [mail, saved] = await Promise.allSettled([sendEmails(msg), saveToSanity(msg)]);
  if (mail.status === "rejected") console.error("Contact email failed:", mail.reason);
  if (saved.status === "rejected") console.error("Contact save to Sanity failed:", saved.reason);
  const delivered = mail.value === true || saved.value === true;
  if (delivered) return Response.json({ ok: true });

  const configured = mail.status === "rejected" || saved.status === "rejected";
  return configured
    ? Response.json({ ok: false, error: "Could not send your message." }, { status: 502 })
    : Response.json({ ok: false, error: "The form is not set up yet." }, { status: 503 });
}
