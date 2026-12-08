"use server";

import config from "@payload-config";
import { getPayload } from "payload";

export type ContactState = {
  ok: boolean;
  message: string;
  errors?: Partial<Record<"name" | "email" | "service" | "message", string>>;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const service = String(formData.get("service") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  const errors: ContactState["errors"] = {};
  if (name.length < 2 || name.length > 100) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(email) || email.length > 200) errors.email = "Please enter a valid email.";
  if (!service || service.length > 100) errors.service = "Please choose a service.";
  if (message.length < 10 || message.length > 5000)
    errors.message = "Tell us a little more (at least 10 characters).";

  if (Object.keys(errors).length > 0) {
    return { ok: false, message: "Please fix the highlighted fields.", errors };
  }

  try {
    const payload = await getPayload({ config });
    // Saved to CMS → Inbox → Enquiries. Public create is blocked by the
    // collection's access rules; the Local API here is the only way in.
    await payload.create({
      collection: "contact-submissions",
      data: { name, email, service, message, status: "new" },
      overrideAccess: true,
    });
  } catch (err) {
    console.error("Failed to save contact submission", err);
    return {
      ok: false,
      message: "Sorry, something went wrong. Please email us directly.",
    };
  }

  return {
    ok: true,
    message: `Thanks ${name.split(" ")[0]}! We'll get back to you within one business day.`,
  };
}
