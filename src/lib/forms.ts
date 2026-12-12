export type FormKind = "contact" | "complaint" | "meeting" | "survey" | "testimonial";

export type FormValues = Record<string, string>;
export type FormErrors = Record<string, string>;

/**
 * Single integration point for all forms.
 * Replace the body with a fetch() to an API route / email provider / database later.
 */
export async function submitForm(kind: FormKind, values: FormValues): Promise<{ ok: true }> {
  await new Promise((resolve) => setTimeout(resolve, 600));
  if (process.env.NODE_ENV !== "production") {
    console.info(`[form:${kind}]`, values);
  }
  return { ok: true };
}

const phoneRe = /^(?:\+?88)?01[3-9]\d{8}$/;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const bnToEn = (s: string) => s.replace(/[০-৯]/g, (c) => String("০১২৩৪৫৬৭৮৯".indexOf(c)));

export function isValidPhone(value: string): boolean {
  return phoneRe.test(bnToEn(value).replace(/[\s-]/g, ""));
}

export function isValidEmail(value: string): boolean {
  return emailRe.test(value.trim());
}

export type Rule = {
  required?: boolean;
  min?: number;
  max?: number;
  type?: "phone" | "email";
  label: string;
};

export function validate(values: FormValues, rules: Record<string, Rule>): FormErrors {
  const errors: FormErrors = {};
  for (const [key, rule] of Object.entries(rules)) {
    const v = (values[key] ?? "").trim();
    if (!v) {
      if (rule.required) errors[key] = `${rule.label} আবশ্যক`;
      continue;
    }
    if (rule.min && v.length < rule.min) errors[key] = `${rule.label} কমপক্ষে ${rule.min} অক্ষরের হতে হবে`;
    else if (rule.max && v.length > rule.max) errors[key] = `${rule.label} সর্বোচ্চ ${rule.max} অক্ষরের হতে পারবে`;
    else if (rule.type === "phone" && !isValidPhone(v)) errors[key] = "সঠিক মোবাইল নম্বর দিন (যেমন: ০১৭XXXXXXXX)";
    else if (rule.type === "email" && !isValidEmail(v)) errors[key] = "সঠিক ইমেইল ঠিকানা দিন";
  }
  return errors;
}
