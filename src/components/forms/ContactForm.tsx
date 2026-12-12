"use client";

import { ErrorBanner, Field, SubmitButton, SuccessMessage, useForm } from "./FormKit";

const rules = {
  name: { label: "নাম", required: true, min: 2, max: 80 },
  phone: { label: "ফোন নম্বর", required: true, type: "phone" as const },
  message: { label: "বার্তা", required: true, min: 10, max: 1000 },
};

export function ContactForm() {
  const f = useForm("contact", { name: "", phone: "", message: "" }, rules);

  if (f.status === "done")
    return <SuccessMessage title="ধন্যবাদ!" text="আপনার বার্তা সফলভাবে পাঠানো হয়েছে। আমরা শিগগিরই যোগাযোগ করব।" onReset={f.reset} />;

  return (
    <form onSubmit={f.onSubmit} noValidate className="space-y-5">
      <Field label="আপনার নাম" name="name" required error={f.errors.name}>
        {(p) => (
          <input name="name" id={p.id} className={p.className} aria-invalid={p.invalid} aria-describedby={p.describedBy}
            autoComplete="name" value={f.values.name} onChange={(e) => f.set("name", e.target.value)} />
        )}
      </Field>
      <Field label="ফোন নম্বর" name="phone" required error={f.errors.phone}>
        {(p) => (
          <input name="phone" id={p.id} className={p.className} aria-invalid={p.invalid} aria-describedby={p.describedBy}
            type="tel" inputMode="tel" autoComplete="tel" placeholder="০১৭XXXXXXXX"
            value={f.values.phone} onChange={(e) => f.set("phone", e.target.value)} />
        )}
      </Field>
      <Field label="আপনার বার্তা" name="message" required error={f.errors.message} hint={`${f.values.message.length}/1000`}>
        {(p) => (
          <textarea name="message" id={p.id} className={p.className} aria-invalid={p.invalid} aria-describedby={p.describedBy}
            rows={5} maxLength={1000} value={f.values.message} onChange={(e) => f.set("message", e.target.value)} />
        )}
      </Field>
      <ErrorBanner show={f.status === "error"} />
      <SubmitButton sending={f.status === "sending"}>বার্তা পাঠান</SubmitButton>
    </form>
  );
}
