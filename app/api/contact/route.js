import { createClient } from "next-sanity";
import { validateContact } from "@/lib/contact-validation";
import { apiVersion, dataset, projectId } from "@/sanity/env";

// Saves a contact form message as a "Contact message" document in Sanity (visible in Studio).
// Needs SANITY_WRITE_TOKEN (an Editor API token) in the server environment; without it the form reports a failure.
export async function POST(request) {
  const token = process.env.SANITY_WRITE_TOKEN;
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
  if (!token || !projectId) return Response.json({ ok: false, error: "The form is not set up yet." }, { status: 503 });

  try {
    const client = createClient({ projectId, dataset, apiVersion, token, useCdn: false });
    await client.create({
      _type: "contactMessage",
      name: body.name.trim(),
      email: body.email.trim(),
      phone: body.phone,
      purpose: body.purpose,
      message: (body.message || "").trim(),
      submittedAt: new Date().toISOString(),
    });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false, error: "Could not save your message." }, { status: 502 });
  }
}
