"use client";

import { useState } from "react";
import { MapPin, MessageSquareText, Phone, Send, Snowflake, User, Wrench } from "lucide-react";
import { WhatsAppIcon } from "./ui/Icons";
import { services } from "@/data/services";
import { site, whatsappLink } from "@/data/site";

// No backend: the form builds a message and opens WhatsApp with it already typed.
// Nothing is stored or sent anywhere else.
const acTypes = ["Split AC", "Window AC", "Inverter AC", "Cassette / Commercial", "Not sure"];
const limits = { name: 60, area: 80, message: 500 };

const field =
  "w-full rounded-xl border border-brand-100 bg-brand-50/40 py-3 pl-11 pr-4 text-sm font-semibold text-ink outline-none transition placeholder:font-medium placeholder:text-ink/40 hover:border-brand-300 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-100";
const label = "mb-1.5 block text-sm font-extrabold text-ink";
const iconBox = "pointer-events-none absolute left-4 text-brand-500";

// keep only plain text: no line breaks in one-line fields, trimmed, length-capped
const clean = (value, max, multiline = false) =>
  (multiline ? value.replace(/\t/g, " ") : value.replace(/\s+/g, " "))
    .replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, "")
    .trim()
    .slice(0, max);

export default function ContactForm() {
  const [errors, setErrors] = useState({});

  function onSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = clean(String(data.get("name") ?? ""), limits.name);
    const phone = String(data.get("phone") ?? "").replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
    const area = clean(String(data.get("area") ?? ""), limits.area);
    const service = String(data.get("service") ?? "");
    const acType = String(data.get("acType") ?? "");
    const message = clean(String(data.get("message") ?? ""), limits.message, true);

    const next = {};
    if (name.length < 2) next.name = "Please enter your name.";
    if (!/^[6-9]\d{9}$/.test(phone)) next.phone = "Enter a valid 10-digit mobile number.";
    // only accept options that exist in the lists
    if (!services.some((s) => s.title === service) && service !== "Other") next.service = "Please choose a service.";
    setErrors(next);
    if (Object.keys(next).length) return;

    const details = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      area && `Area: ${area}`,
      `Service: ${service}`,
      acTypes.includes(acType) && `AC Type: ${acType}`,
      message && `Message: ${message}`,
    ].filter(Boolean);
    const text = `Hi ${site.shortName}! I would like to book an AC service.\n\n${details.join("\n")}`;

    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  }

  const err = (k) =>
    errors[k] && (
      <p id={`${k}-error`} role="alert" className="mt-1 text-xs font-bold text-red-600">
        {errors[k]}
      </p>
    );

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="overflow-hidden rounded-[28px] bg-white shadow-[0_30px_60px_-25px_rgb(10_42_107/0.35)] ring-1 ring-brand-100"
    >
      {/* green header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#0f7a3f] via-[#128c4a] to-[#25d366] px-6 py-6 text-white sm:px-8">
        <div className="relative flex items-center gap-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-[#128c4a] shadow-lg">
            <WhatsAppIcon className="h-8 w-8" />
          </span>
          <div>
            <h2 className="font-heading text-2xl font-black leading-tight sm:text-[1.7rem]">Book a Service</h2>
            <p className="mt-0.5 text-sm text-white/90">Fill the form — it opens WhatsApp with your details.</p>
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className={label}>
              Your Name <span className="text-red-600">*</span>
            </label>
            <div className="relative flex items-center">
              <User className={`${iconBox} h-5 w-5`} aria-hidden="true" />
              <input
                id="name"
                name="name"
                autoComplete="name"
                maxLength={limits.name}
                placeholder="e.g. Rahul Sharma"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
                className={field}
              />
            </div>
            {err("name")}
          </div>
          <div>
            <label htmlFor="phone" className={label}>
              Mobile Number <span className="text-red-600">*</span>
            </label>
            <div className="relative flex items-center">
              <Phone className={`${iconBox} h-5 w-5`} aria-hidden="true" />
              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                maxLength={14}
                placeholder="10-digit number"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "phone-error" : undefined}
                className={field}
              />
            </div>
            {err("phone")}
          </div>
          <div>
            <label htmlFor="service" className={label}>
              Service <span className="text-red-600">*</span>
            </label>
            <div className="relative flex items-center">
              <Wrench className={`${iconBox} h-5 w-5`} aria-hidden="true" />
              <select
                id="service"
                name="service"
                defaultValue=""
                aria-invalid={Boolean(errors.service)}
                aria-describedby={errors.service ? "service-error" : undefined}
                className={`${field} select-themed`}
              >
                <option value="" disabled>
                  Choose a service
                </option>
                {services.map((s) => (
                  <option key={s.slug}>{s.title}</option>
                ))}
                <option>Other</option>
              </select>
            </div>
            {err("service")}
          </div>
          <div>
            <label htmlFor="acType" className={label}>
              AC Type
            </label>
            <div className="relative flex items-center">
              <Snowflake className={`${iconBox} h-5 w-5`} aria-hidden="true" />
              <select id="acType" name="acType" defaultValue="" className={`${field} select-themed`}>
                <option value="">Select (optional)</option>
                {acTypes.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="area" className={label}>
              Area / Address
            </label>
            <div className="relative flex items-center">
              <MapPin className={`${iconBox} h-5 w-5`} aria-hidden="true" />
              <input
                id="area"
                name="area"
                autoComplete="street-address"
                maxLength={limits.area}
                placeholder="e.g. Pali Hill, Bandra West"
                className={field}
              />
            </div>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="message" className={label}>
              Problem / Message
            </label>
            <div className="relative">
              <MessageSquareText className={`${iconBox} top-3.5 h-5 w-5`} aria-hidden="true" />
              <textarea
                id="message"
                name="message"
                rows={4}
                maxLength={limits.message}
                placeholder="Tell us what's wrong with your AC…"
                className={`${field} resize-y`}
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="shine mx-auto mt-7 flex w-full max-w-xs items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#25d366] to-[#128c4a] px-7 py-3.5 text-base font-extrabold text-white shadow-[0_14px_30px_-10px_rgb(37_211_102/0.8)] transition hover:-translate-y-0.5 hover:brightness-105"
        >
          <Send className="h-5 w-5" aria-hidden="true" /> Send on WhatsApp
        </button>
        <p className="mt-3 text-center text-xs text-muted">
          Your details are only sent to our WhatsApp ({site.phone}) — nothing is saved on this website.
        </p>
      </div>
    </form>
  );
}
