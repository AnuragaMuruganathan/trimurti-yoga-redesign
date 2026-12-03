"use client";

import { ArrowUpRight, BedDouble, CalendarDays, Leaf, Mail, MessageCircle, NotebookPen, Phone, UserRound } from "lucide-react";
import { type FormEvent, useRef, useState } from "react";
import { courseOptions, monthOptions } from "@/data/training";
import { useApplication } from "./ApplicationProvider";

type FieldErrors = Partial<Record<"name" | "email" | "phone", string>>;

export default function ApplicationForm() {
  const { selectedCourse, selectedMonth, chooseTraining, setSelectedMonth } = useApplication();
  const [whatsAppUrl, setWhatsAppUrl] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const formRef = useRef<HTMLFormElement>(null);

  function clearError(field: keyof FieldErrors) {
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const nextErrors: FieldErrors = {};
    if (name.length < 2) nextErrors.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Enter a valid email address.";
    const phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.length < 7 || phoneDigits.length > 15) nextErrors.phone = "Enter a valid WhatsApp number, including country code.";

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      const firstField = ["name", "email", "phone"].find((field) => nextErrors[field as keyof FieldErrors]);
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLInputElement>(`[name="${firstField}"]`)?.focus());
      return;
    }

    setErrors({});
    const notes = String(form.get("notes") || "").trim();
    const message = [
      "Hello Trimurti Yoga Bali, I would like to apply for a teacher training.",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `WhatsApp: ${phone}`,
      `Training: ${selectedCourse}`,
      `Preferred dates: ${selectedMonth}`,
      `Accommodation: ${form.get("accommodation")}`,
      ...(notes ? [`Notes: ${notes}`] : []),
    ].join("\n");
    const url = `https://wa.me/491719267148?text=${encodeURIComponent(message)}`;
    setWhatsAppUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="application-form" ref={formRef} onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <label className="field field-full">
          <span className="field-label"><UserRound size={20} aria-hidden="true" />Full name</span>
          <input name="name" type="text" autoComplete="name" placeholder="Your name…" required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} onChange={() => clearError("name")} />
          {errors.name && <span className="field-error" id="name-error" role="alert">{errors.name}</span>}
        </label>
        <label className="field">
          <span className="field-label"><Mail size={20} aria-hidden="true" />Email address</span>
          <input name="email" type="email" autoComplete="email" spellCheck={false} placeholder="you@example.com" required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} onChange={() => clearError("email")} />
          {errors.email && <span className="field-error" id="email-error" role="alert">{errors.email}</span>}
        </label>
        <label className="field">
          <span className="field-label"><Phone size={20} aria-hidden="true" />WhatsApp number</span>
          <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="Country code and number…" required aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "phone-error" : undefined} onChange={() => clearError("phone")} />
          {errors.phone && <span className="field-error" id="phone-error" role="alert">{errors.phone}</span>}
        </label>
        <label className="field field-full">
          <span className="field-label"><Leaf size={20} aria-hidden="true" />Choose your training</span>
          <select value={selectedCourse} onChange={(event) => chooseTraining(event.target.value)}>
            {courseOptions.map((course) => <option key={course}>{course}</option>)}
          </select>
        </label>
        <label className="field">
          <span className="field-label"><CalendarDays size={20} aria-hidden="true" />Preferred dates</span>
          <select value={selectedMonth} onChange={(event) => setSelectedMonth(event.target.value)}>
            {monthOptions.map((month) => <option key={month}>{month}</option>)}
          </select>
        </label>
        <label className="field">
          <span className="field-label"><BedDouble size={20} aria-hidden="true" />Accommodation</span>
          <select name="accommodation" defaultValue="Double sharing">
            <option>Single room</option>
            <option>Double sharing</option>
            <option>Triple sharing</option>
            <option>I need guidance</option>
          </select>
        </label>
        <label className="field field-full">
          <span className="field-label"><NotebookPen size={20} aria-hidden="true" />Dietary needs or questions (optional)</span>
          <textarea name="notes" placeholder="Tell the team what would help you prepare…" />
        </label>
      </div>
      <button className="button button-primary form-submit" type="submit" aria-label="Continue on WhatsApp in a new tab">
        Continue on WhatsApp <MessageCircle size={20} aria-hidden="true" />
      </button>
      <p className="form-note">WhatsApp opens a pre-filled application. Send it there when ready. <a href="/privacy-policy">How your details are handled</a>.</p>
      {whatsAppUrl && (
        <p className="form-status" role="status" aria-live="polite">
          Your enquiry is ready. Send the pre-filled message in WhatsApp to complete it.{" "}
          <a href={whatsAppUrl} target="_blank" rel="noreferrer" aria-label="Open your prepared WhatsApp enquiry in a new tab">Open it again <ArrowUpRight size={13} aria-hidden="true" /></a>
        </p>
      )}
    </form>
  );
}
