"use client";

import { ErrorBanner, Field, SubmitButton, SuccessMessage, useForm } from "./FormKit";

const rules = {
  name: { label: "নাম", required: true, min: 2, max: 80 },
  phone: { label: "ফোন নম্বর", required: true, type: "phone" as const },
  address: { label: "বৈঠকের স্থান / এলাকা", required: true, min: 3, max: 200 },
  date: { label: "প্রস্তাবিত তারিখ", required: true },
  attendees: { label: "আনুমানিক উপস্থিতি", required: true },
  message: { label: "অতিরিক্ত তথ্য", max: 800 },
};

export function MeetingForm() {
  const f = useForm("meeting", { name: "", phone: "", address: "", date: "", attendees: "", message: "" }, rules);

  if (f.status === "done")
    return <SuccessMessage title="আবেদন জমা হয়েছে" text="আপনার উঠান বৈঠকের আবেদনটি গ্রহণ করা হয়েছে। আমরা যোগাযোগ করে সময় নিশ্চিত করব।" onReset={f.reset} />;

  return (
    <form onSubmit={f.onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="আপনার নাম" name="name" required error={f.errors.name}>
          {(p) => <input name="name" id={p.id} className={p.className} aria-invalid={p.invalid} aria-describedby={p.describedBy} autoComplete="name" value={f.values.name} onChange={(e) => f.set("name", e.target.value)} />}
        </Field>
        <Field label="ফোন নম্বর" name="phone" required error={f.errors.phone}>
          {(p) => <input name="phone" id={p.id} className={p.className} aria-invalid={p.invalid} aria-describedby={p.describedBy} type="tel" inputMode="tel" autoComplete="tel" placeholder="০১৭XXXXXXXX" value={f.values.phone} onChange={(e) => f.set("phone", e.target.value)} />}
        </Field>
      </div>
      <Field label="বৈঠকের স্থান / এলাকা" name="address" required error={f.errors.address}>
        {(p) => <input name="address" id={p.id} className={p.className} aria-invalid={p.invalid} aria-describedby={p.describedBy} value={f.values.address} onChange={(e) => f.set("address", e.target.value)} />}
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="প্রস্তাবিত তারিখ" name="date" required error={f.errors.date}>
          {(p) => <input name="date" id={p.id} className={p.className} aria-invalid={p.invalid} aria-describedby={p.describedBy} type="date" value={f.values.date} onChange={(e) => f.set("date", e.target.value)} />}
        </Field>
        <Field label="আনুমানিক উপস্থিতি" name="attendees" required error={f.errors.attendees}>
          {(p) => (
            <select name="attendees" id={p.id} className={p.className} aria-invalid={p.invalid} aria-describedby={p.describedBy} value={f.values.attendees} onChange={(e) => f.set("attendees", e.target.value)}>
              <option value="">নির্বাচন করুন</option>
              <option>১০–২০ জন</option>
              <option>২১–৫০ জন</option>
              <option>৫১–১০০ জন</option>
              <option>১০০+ জন</option>
            </select>
          )}
        </Field>
      </div>
      <Field label="অতিরিক্ত তথ্য" name="message" error={f.errors.message}>
        {(p) => <textarea name="message" id={p.id} className={p.className} aria-invalid={p.invalid} aria-describedby={p.describedBy} rows={4} maxLength={800} value={f.values.message} onChange={(e) => f.set("message", e.target.value)} />}
      </Field>
      <ErrorBanner show={f.status === "error"} />
      <SubmitButton sending={f.status === "sending"}>আবেদন জমা দিন</SubmitButton>
    </form>
  );
}
