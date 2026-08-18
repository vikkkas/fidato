"use server";

import { resend, FROM_EMAIL, TO_EMAIL } from "../lib/resend";
import { validateEmail, validateRequired, validateUrl } from "../lib/validation";

export type ApplicationState = {
  status: "idle" | "sent" | "error";
  errors: Partial<Record<"name" | "email" | "portfolio", string>>;
  message?: string;
};

export async function submitApplicationForm(
  _prevState: ApplicationState,
  formData: FormData
): Promise<ApplicationState> {
  const name = String(formData.get("name") ?? "");
  const email = String(formData.get("email") ?? "");
  const role = String(formData.get("role") ?? "");
  const portfolio = String(formData.get("portfolio") ?? "");
  const message = String(formData.get("message") ?? "");

  const errors = {
    name: validateRequired(name, "Name"),
    email: validateEmail(email),
    portfolio: validateUrl(portfolio, false),
  };
  if (Object.values(errors).some(Boolean)) {
    return { status: "error", errors };
  }

  try {
    await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo: email,
      subject: `Career application — ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nRole applying for: ${role || "Not specified"}\nPortfolio / resume link: ${portfolio}\n\n${message}`,
    });
  } catch {
    return { status: "error", errors: {}, message: "Something went wrong sending your application. Please try again." };
  }

  return { status: "sent", errors: {} };
}
