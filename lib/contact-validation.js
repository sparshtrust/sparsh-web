// Shared by the form (browser) and /api/contact (server), so both apply the same rules.
export const PURPOSES = ["Donation inquiry", "Volunteering", "Partnership", "Feedback", "Other"];

const NAME = /^[A-Za-z\u00C0-\u024F][A-Za-z\u00C0-\u024F .'-]{1,59}$/;
// local part: letters, digits and . _ % + - (no leading/trailing/double dots); domain: labels of letters/digits/hyphens, TLD of 2+ letters
const EMAIL = /^(?!\.)(?!.*\.\.)[A-Za-z0-9._%+-]{1,64}(?<!\.)@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,24}$/;
const PHONE = /^[6-9]\d{9}$/; // 10-digit Indian mobile number

/** Returns { field: "message" } for every problem; an empty object means valid. */
export function validateContact({ name = "", email = "", phone = "", purpose = "", message = "" }) {
  const e = {};
  const n = name.trim();
  if (!n) e.name = "Please enter your full name.";
  else if (!NAME.test(n)) e.name = "Use letters only (2 to 60 characters).";
  const m = email.trim();
  if (!m) e.email = "Please enter your email address.";
  else if (m.length > 254 || !EMAIL.test(m)) e.email = "Enter a valid email, like name@example.com.";
  if (!phone) e.phone = "Please enter your contact number.";
  else if (!PHONE.test(phone)) e.phone = "Enter a valid 10-digit mobile number.";
  if (!purpose) e.purpose = "Please choose a purpose.";
  else if (!PURPOSES.includes(purpose)) e.purpose = "Please choose one of the options.";
  if (message.length > 1000) e.message = "Please keep your message under 1000 characters.";
  return e;
}
