const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+()\d][\d\s().-]{6,}$/;
const URL_RE = /^https?:\/\/[^\s]+\.[^\s]+$/i;

export type FieldErrors<T extends string> = Partial<Record<T, string>>;

export function validateRequired(value: string, label: string): string | undefined {
  return value.trim() ? undefined : `${label} is required.`;
}

export function validateEmail(value: string, required = true): string | undefined {
  if (!value.trim()) return required ? "Email is required." : undefined;
  return EMAIL_RE.test(value.trim()) ? undefined : "Enter a valid email address.";
}

export function validatePhone(value: string, required = true): string | undefined {
  if (!value.trim()) return required ? "Contact number is required." : undefined;
  return PHONE_RE.test(value.trim()) ? undefined : "Enter a valid contact number.";
}

export function validateUrl(value: string, required = false): string | undefined {
  if (!value.trim()) return required ? "This field is required." : undefined;
  return URL_RE.test(value.trim()) ? undefined : "Enter a valid URL (starting with http:// or https://).";
}
