"use server";

import { resend, FROM_EMAIL, TO_EMAIL } from "../lib/resend";
import { validateEmail, validateRequired } from "../lib/validation";

export type ContactState = {
  status: "idle" | "sent" | "error";
  errors: Partial<Record<"name" | "email", string>>;
  message?: string;
};

export async function submitContactForm(
  _prevState: ContactState,
  formData: FormData
): Promise<ContactState> {
  const name = String(formData.get("name") ?? "");
  const company = String(formData.get("company") ?? "");
  const email = String(formData.get("email") ?? "");
  const message = String(formData.get("message") ?? "");

  const errors = {
    name: validateRequired(name, "Name"),
    email: validateEmail(email),
  };
  if (Object.values(errors).some(Boolean)) {
    return { status: "error", errors };
  }

  try {
    await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo: email,
      subject: `Project enquiry — ${name}`,
      text: `Name: ${name}\nCompany / practice: ${company}\nEmail: ${email}\n\n${message}`,
    });
  } catch {
    return { status: "error", errors: {}, message: "Something went wrong sending your enquiry. Please try again." };
  }

  return { status: "sent", errors: {} };
}
