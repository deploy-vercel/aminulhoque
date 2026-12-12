"use client";

import { complaintCategories } from "@/data/misc";
import { ErrorBanner, Field, SubmitButton, SuccessMessage, useForm } from "./FormKit";

const rules = {
  name: { label: "নাম", required: true, min: 2, max: 80 },
  phone: { label: "ফোন নম্বর", required: true, type: "phone" as const },
  category: { label: "অভিযোগের ধরন", required: true },
  address: { label: "এলাকা / ঠিকানা", required: true, min: 3, max: 200 },
  message: { label: "অভিযোগের বিবরণ", required: true, min: 10, max: 1500 },
};

export function ComplaintForm() {
  const f = useForm("complaint", { name: "", phone: "", category: "", address: "", message: "" }, rules);

  if (f.status === "done")
    return <SuccessMessage title="অভিযোগ গৃহীত হয়েছে" text="আপনার অভিযোগটি জমা হয়েছে। বিষয়টি গুরুত্বের সঙ্গে খতিয়ে দেখা হবে।" onReset={f.reset} />;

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
      <Field label="অভিযোগের ধরন" name="category" required error={f.errors.category}>
        {(p) => (
          <select name="category" id={p.id} className={p.className} aria-invalid={p.invalid} aria-describedby={p.describedBy} value={f.values.category} onChange={(e) => f.set("category", e.target.value)}>
            <option value="">নির্বাচন করুন</option>
            {complaintCategories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        )}
      </Field>
      <Field label="এলাকা / ঠিকানা" name="address" required error={f.errors.address}>
        {(p) => <input name="address" id={p.id} className={p.className} aria-invalid={p.invalid} aria-describedby={p.describedBy} autoComplete="street-address" value={f.values.address} onChange={(e) => f.set("address", e.target.value)} />}
      </Field>
      <Field label="অভিযোগের বিবরণ" name="message" required error={f.errors.message} hint={`${f.values.message.length}/1500`}>
        {(p) => <textarea name="message" id={p.id} className={p.className} aria-invalid={p.invalid} aria-describedby={p.describedBy} rows={5} maxLength={1500} value={f.values.message} onChange={(e) => f.set("message", e.target.value)} />}
      </Field>
      <ErrorBanner show={f.status === "error"} />
      <SubmitButton sending={f.status === "sending"}>অভিযোগ জমা দিন</SubmitButton>
    </form>
  );
}
