// HTML emails for the contact form: the notification to the team and the thank-you to the visitor.
// Email clients ignore <style> and modern CSS, so everything is tables with inline styles.
import { contactInfo } from "@/lib/content/contact";
import { LOGO_PNG_BASE64 } from "./logo";

const C = { green: "#06392A", cream: "#F5EBE2", lime: "#A1C62A", text: "#1F3A30", muted: "#6B7C75", line: "#E8DDD2", white: "#FFFFFF" };
const FONT = "Arial, Helvetica, sans-serif";
const LOGO_CID = "sparsh-logo";

/** The logo travels as an inline attachment, so it shows even when the site URL is not public (e.g. localhost). */
export const logoAttachment = {
  filename: "sparsh-logo.png",
  content: Buffer.from(LOGO_PNG_BASE64, "base64"),
  contentType: "image/png",
  cid: LOGO_CID,
};

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
// Links in emails must work from the recipient's inbox, so they never use the dev address (NEXT_PUBLIC_SITE_URL is localhost
// locally). Staging for now; set EMAIL_SITE_URL (e.g. https://sparshtrust.org) when the site goes live.
const EMAIL_SITE_URL = process.env.EMAIL_SITE_URL || "https://sparsh-web-rho.vercel.app";
const url = (p) => new URL(p, EMAIL_SITE_URL).toString();
const formatPhone = (p) => (/^\d{10}$/.test(p) ? `+91 ${p.slice(0, 5)} ${p.slice(5)}` : p);
const formatDate = (d) =>
  `${new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", day: "2-digit", month: "short", year: "numeric" }).format(d)}, ${new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: true }).format(d)} IST`;

/** Shared outer frame: cream page, white card, logo on top. */
function layout({ preheader, body, footer }) {
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>Sparsh</title></head>
<body style="margin:0;padding:0;background:${C.cream};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.cream};">
  <tr><td align="center" style="padding:32px 12px;">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:${C.white};border:1px solid ${C.line};border-radius:16px;">
      <tr><td style="padding:36px 40px 0 40px;">
        <img src="cid:${LOGO_CID}" width="150" alt="Sparsh" style="display:block;width:150px;height:auto;border:0;">
      </td></tr>
      <tr><td style="padding:28px 40px 36px 40px;font-family:${FONT};font-size:15px;line-height:1.6;color:${C.text};">${body}</td></tr>
    </table>
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;">
      <tr><td style="padding:20px 40px;font-family:${FONT};font-size:12px;line-height:1.6;color:${C.muted};text-align:center;">${footer}</td></tr>
    </table>
  </td></tr>
</table>
</body></html>`;
}

const p = (html, extra = "") => `<p style="margin:0 0 16px 0;${extra}">${html}</p>`;

// ---------------------------------------------------------------- Team notification

/** Email to the team for each new message. */
export function inquiryEmail(msg, submittedAt = new Date()) {
  const when = formatDate(submittedAt);
  const cell = "padding:12px 16px;border:1px solid " + C.line + ";font-family:" + FONT + ";font-size:14px;vertical-align:top;";
  const rows = [
    ["Name", esc(msg.name)],
    ["Email", `<a href="mailto:${esc(msg.email)}" style="color:${C.green};text-decoration:underline;">${esc(msg.email)}</a>`],
    ["Contact Number", `<a href="tel:+91${esc(msg.phone)}" style="color:${C.text};text-decoration:none;">${esc(formatPhone(msg.phone))}</a>`],
    ["Purpose", esc(msg.purpose)],
  ]
    .map(
      ([k, v], i) =>
        `<tr style="background:${i % 2 ? "#FBF7F2" : C.white};"><td width="36%" style="${cell}font-weight:bold;color:${C.green};">${k}</td><td style="${cell}color:${C.text};">${v}</td></tr>`
    )
    .join("");

  const message = msg.message
    ? `<p style="margin:28px 0 8px 0;font-weight:bold;color:${C.green};">Message</p>
       <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
         <td style="background:${C.cream};border-left:4px solid ${C.lime};padding:16px 20px;font-family:${FONT};font-size:15px;line-height:1.6;color:${C.text};white-space:pre-wrap;">${esc(msg.message)}</td>
       </tr></table>`
    : `<p style="margin:28px 0 0 0;color:${C.muted};font-style:italic;">No message was added.</p>`;

  const subject = encodeURIComponent(`Re: Your message to Sparsh (${msg.purpose})`);
  const body = `
    <h1 style="margin:0 0 6px 0;font-family:${FONT};font-size:24px;line-height:1.3;color:${C.green};">New enquiry received</h1>
    ${p(`Submitted on ${when} via the website contact form.`, `font-size:13px;color:${C.muted};margin-bottom:24px;`)}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">${rows}</table>
    ${message}
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:28px;"><tr>
      <td style="background:${C.green};border-radius:6px;">
        <a href="mailto:${esc(msg.email)}?subject=${subject}" style="display:inline-block;padding:14px 26px;font-family:${FONT};font-size:14px;font-weight:bold;letter-spacing:0.6px;color:${C.cream};text-decoration:none;text-transform:uppercase;">Reply by email</a>
      </td>
    </tr></table>`;

  return {
    subject: `New enquiry: ${msg.purpose} from ${msg.name}`,
    html: layout({ preheader: `${msg.name} sent a ${msg.purpose.toLowerCase()} message.`, body, footer: "This notification was sent automatically from the Sparsh website." }),
    text: [
      `New enquiry received (${when})`,
      "",
      `Name: ${msg.name}`,
      `Email: ${msg.email}`,
      `Contact Number: ${formatPhone(msg.phone)}`,
      `Purpose: ${msg.purpose}`,
      "",
      `Message:\n${msg.message || "(no message)"}`,
    ].join("\n"),
  };
}

// ---------------------------------------------------------------- Visitor thank-you

const PURPOSE_LINES = {
  "Donation inquiry":
    "Every contribution helps us reach the people, animals and communities who need it most. We have received your donation inquiry, and our team will share the details on how you can give and where your support will go.",
  Volunteering:
    "Volunteers are at the heart of everything we do, and we are glad you want to give your time. We have received your request, and our team will reach out about opportunities that match your interests.",
  Partnership:
    "Strong partnerships help us do more, for more people. We have received your partnership enquiry, and our team will get in touch to explore how we can work together.",
  Feedback:
    "We have received your feedback. It helps us understand what is working and where we can do better for the communities we serve.",
  Other: "We have received your message, and the right person from our team will look into it.",
};

const link = (href, label) =>
  `<a href="${href}" style="display:inline-block;padding-bottom:3px;border-bottom:2px solid ${C.lime};font-family:${FONT};font-size:14px;font-weight:bold;letter-spacing:0.4px;color:${C.green};text-decoration:none;text-transform:uppercase;">${label}&nbsp;&rsaquo;</a>`;

/** Thank-you email to the person who filled in the form. */
export function thankYouEmail(msg, contactEmail = contactInfo.email) {
  const firstName = msg.name.trim().split(/\s+/)[0];
  const year = new Date().getFullYear();
  const footerLinks = [
    ["Contact", "/contact"],
    ["Our Story", "/our-story"],
    ["Terms &amp; Conditions", "/terms-and-conditions"],
    ["Privacy Policy", "/privacy-policy"],
  ]
    .map(([label, href]) => `<a href="${url(href)}" style="color:${C.green};text-decoration:none;">${label}</a>`)
    .join(`&nbsp;&nbsp;|&nbsp;&nbsp;`);

  const body = `
    ${p(`Dear ${esc(firstName)},`)}
    ${p(`Thank you for reaching out to <strong style="color:${C.green};">Sparsh</strong>.`)}
    ${p(esc(PURPOSE_LINES[msg.purpose] || PURPOSE_LINES.Other))}
    ${p("Our team will get back to you as soon as possible. In the meantime, take a look at the work your support makes possible.")}
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 24px 0;">
      <tr><td style="padding-bottom:14px;">${link(url("/our-initiatives"), "Explore our initiatives")}</td></tr>
      <tr><td>${link(url("/our-story"), "Read our story")}</td></tr>
    </table>
    ${p("With gratitude,", "margin-bottom:4px;")}
    ${p("Team Sparsh", `font-weight:bold;color:${C.green};margin-bottom:28px;`)}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="border-top:1px solid ${C.line};padding-top:20px;font-family:${FONT};font-size:13px;line-height:1.7;color:${C.muted};">
      For any queries, write to us at <a href="mailto:${contactEmail}" style="color:${C.green};font-weight:bold;text-decoration:none;">${contactEmail}</a>
    </td></tr></table>`;

  return {
    subject: "Thank you for contacting Sparsh",
    html: layout({
      preheader: "We have received your message and will get back to you soon.",
      body,
      footer: `${footerLinks}<br><br>&copy; 2022 - ${year} Sparsh Trust. All Rights Reserved.`,
    }),
    text: [
      `Dear ${firstName},`,
      "",
      "Thank you for reaching out to Sparsh.",
      "",
      PURPOSE_LINES[msg.purpose] || PURPOSE_LINES.Other,
      "",
      "Our team will get back to you as soon as possible.",
      "",
      `Explore our initiatives: ${url("/our-initiatives")}`,
      `Read our story: ${url("/our-story")}`,
      "",
      "With gratitude,",
      "Team Sparsh",
      "",
      `For any queries, write to us at ${contactEmail}`,
      `© 2022 - ${year} Sparsh Trust. All Rights Reserved.`,
    ].join("\n"),
  };
}
