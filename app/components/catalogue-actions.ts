"use server";

import { resend, FROM_EMAIL, TO_EMAIL } from "../lib/resend";
import { validateEmail, validatePhone, validateRequired } from "../lib/validation";

export type CatalogueState = {
  status: "idle" | "sent" | "error";
  errors: Partial<Record<"name" | "phone" | "email" | "profession" | "reason", string>>;
  message?: string;
};

export async function submitCatalogueForm(
  _prevState: CatalogueState,
  formData: FormData
): Promise<CatalogueState> {
  const name = String(formData.get("name") ?? "");
  const phone = String(formData.get("phone") ?? "");
  const email = String(formData.get("email") ?? "");
  const profession = String(formData.get("profession") ?? "");
  const reason = String(formData.get("reason") ?? "");

  const errors = {
    name: validateRequired(name, "Name"),
    phone: validatePhone(phone),
    email: validateEmail(email),
    profession: validateRequired(profession, "Profession"),
    reason: validateRequired(reason, "Reason for downloading the catalogue"),
  };
  if (Object.values(errors).some(Boolean)) {
    return { status: "error", errors };
  }

  try {
    await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo: email,
      subject: `Catalogue download — ${name}`,
      text: `Name: ${name}\nContact number: ${phone}\nEmail: ${email}\nProfession: ${profession}\n\nReason: ${reason}`,
    });
  } catch {
    return { status: "error", errors: {}, message: "Something went wrong. Please try again." };
  }

  return { status: "sent", errors: {} };
}
