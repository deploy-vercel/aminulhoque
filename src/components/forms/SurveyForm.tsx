"use client";

import { useState, type FormEvent } from "react";
import { surveyQuestions } from "@/data/misc";
import { submitForm } from "@/lib/forms";
import { ErrorBanner, SubmitButton, SuccessMessage } from "./FormKit";

export function SurveyForm() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [missing, setMissing] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const miss = surveyQuestions.filter((q) => !answers[q.id]).map((q) => q.id);
    setMissing(miss);
    if (miss.length) {
      document.getElementById(`q-${miss[0]}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setStatus("sending");
    try {
      await submitForm("survey", answers);
      setStatus("done");
      setAnswers({});
    } catch {
      setStatus("error");
    }
  }

  if (status === "done")
    return <SuccessMessage title="আপনার মতামতের জন্য ধন্যবাদ" text="জরিপে অংশগ্রহণের জন্য কৃতজ্ঞতা। আপনার মতামত আমাদের পরিকল্পনায় গুরুত্ব পাবে।" onReset={() => setStatus("idle")} />;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-8">
      {surveyQuestions.map((q, i) => {
        const err = missing.includes(q.id);
        return (
          <fieldset key={q.id} id={`q-${q.id}`} className="rounded-2xl border border-brand-100 bg-white p-5 shadow-sm sm:p-6">
            <legend className="px-2 text-lg font-bold text-brand-900">
              {i + 1}. {q.label}
            </legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {q.options.map((opt) => (
                <label key={opt} className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-colors ${answers[q.id] === opt ? "border-brand-600 bg-brand-50" : "border-brand-100 hover:bg-brand-50/60"}`}>
                  <input
                    type="radio"
                    name={q.id}
                    value={opt}
                    checked={answers[q.id] === opt}
                    onChange={() => {
                      setAnswers((a) => ({ ...a, [q.id]: opt }));
                      setMissing((m) => m.filter((x) => x !== q.id));
                    }}
                    className="h-4 w-4 accent-brand-700"
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
            {err && <p role="alert" className="mt-3 text-sm text-red-600">অনুগ্রহ করে একটি উত্তর নির্বাচন করুন</p>}
          </fieldset>
        );
      })}
      <ErrorBanner show={status === "error"} />
      <SubmitButton sending={status === "sending"}>মতামত জমা দিন</SubmitButton>
    </form>
  );
}
