"use client";

import { useId, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/Icons";
import { submitForm, validate, type FormErrors, type FormKind, type FormValues, type Rule } from "@/lib/forms";

const inputCls =
  "w-full rounded-xl border border-brand-200 bg-white px-4 py-3 text-base text-ink placeholder:text-muted/60 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-300 aria-[invalid=true]:border-red-500";

export function Field({
  label,
  name,
  error,
  required,
  children,
  hint,
}: {
  label: string;
  name: string;
  error?: string;
  required?: boolean;
  hint?: ReactNode;
  children: (props: { id: string; describedBy?: string; className: string; invalid: boolean }) => ReactNode;
}) {
  const uid = useId();
  const id = `${name}-${uid}`;
  const errId = `${id}-err`;
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-2">
        <label htmlFor={id} className="text-sm font-semibold text-brand-900">
          {label}
          {required && <span className="text-red-600"> *</span>}
        </label>
        {hint && <span className="text-xs text-muted">{hint}</span>}
      </div>
      {children({ id, describedBy: error ? errId : undefined, className: inputCls, invalid: !!error })}
      {error && (
        <p id={errId} role="alert" className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export function useForm(kind: FormKind, initial: FormValues, rules: Record<string, Rule>) {
  const [values, setValues] = useState<FormValues>(initial);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  const set = (name: string, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: "" }));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validate(values, rules);
    setErrors(errs);
    if (Object.values(errs).some(Boolean)) {
      const first = Object.keys(errs)[0];
      document.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      await submitForm(kind, values);
      setStatus("done");
      setValues(initial);
    } catch {
      setStatus("error");
    }
  }

  return { values, errors, status, set, onSubmit, reset: () => setStatus("idle") };
}

export function SuccessMessage({ title, text, onReset }: { title: string; text: string; onReset: () => void }) {
  return (
    <div role="status" className="rounded-2xl border border-brand-200 bg-brand-50 p-8 text-center">
      <span className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-brand-600 text-white">
        <CheckIcon width={28} height={28} />
      </span>
      <h3 className="text-xl font-bold text-brand-900">{title}</h3>
      <p className="mt-2 text-muted">{text}</p>
      <Button type="button" variant="outline" className="mt-6" onClick={onReset}>
        আরেকটি পাঠান
      </Button>
    </div>
  );
}

export function SubmitButton({ sending, children }: { sending: boolean; children: ReactNode }) {
  return (
    <Button type="submit" disabled={sending} className="w-full sm:w-auto">
      {sending ? "পাঠানো হচ্ছে..." : children}
    </Button>
  );
}

export function ErrorBanner({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
      দুঃখিত, জমা দেওয়া যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।
    </p>
  );
}
