"use client";

import { StarIcon } from "@/components/ui/Icons";
import { ErrorBanner, Field, SubmitButton, SuccessMessage, useForm } from "./FormKit";

const rules = {
  name: { label: "নাম", required: true, min: 2, max: 80 },
  role: { label: "পরিচয় / পেশা", max: 80 },
  comment: { label: "মতামত", required: true, min: 10, max: 500 },
};

export function TestimonialForm() {
  const f = useForm("testimonial", { name: "", role: "", rating: "5", comment: "" }, rules);
  const rating = Number(f.values.rating);

  if (f.status === "done")
    return <SuccessMessage title="ধন্যবাদ!" text="আপনার মতামত অনুমোদনের পরে এই পেজে প্রকাশ পাবে।" onReset={f.reset} />;

  return (
    <form onSubmit={f.onSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="আপনার নাম" name="name" required error={f.errors.name}>
          {(p) => <input name="name" id={p.id} className={p.className} aria-invalid={p.invalid} aria-describedby={p.describedBy} autoComplete="name" value={f.values.name} onChange={(e) => f.set("name", e.target.value)} />}
        </Field>
        <Field label="পরিচয় / পেশা" name="role" error={f.errors.role}>
          {(p) => <input name="role" id={p.id} className={p.className} aria-invalid={p.invalid} aria-describedby={p.describedBy} value={f.values.role} onChange={(e) => f.set("role", e.target.value)} />}
        </Field>
      </div>
      <div>
        <p className="mb-1.5 text-sm font-semibold text-brand-900" id="rating-label">রেটিং</p>
        <div role="radiogroup" aria-labelledby="rating-label" className="flex gap-1 text-gold-500">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={rating === n}
              aria-label={`${n} তারা`}
              onClick={() => f.set("rating", String(n))}
              className="rounded p-1"
            >
              <StarIcon width={28} height={28} filled={n <= rating} />
            </button>
          ))}
        </div>
      </div>
      <Field label="আপনার মতামত" name="comment" required error={f.errors.comment} hint={`${f.values.comment.length}/500`}>
        {(p) => <textarea name="comment" id={p.id} className={p.className} aria-invalid={p.invalid} aria-describedby={p.describedBy} rows={4} maxLength={500} value={f.values.comment} onChange={(e) => f.set("comment", e.target.value)} />}
      </Field>
      <ErrorBanner show={f.status === "error"} />
      <SubmitButton sending={f.status === "sending"}>মতামত জমা দিন</SubmitButton>
    </form>
  );
}
