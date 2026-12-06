"use client";
import { useState } from "react";

const SCHOOL_EMAIL = "okeregbeokiemute@gmail.com";
const SCHOOL_PHONE_DISPLAY = "+234 805 792 4775";
const SCHOOL_PHONE_TEL = "+2348057924775";

const inputClass =
  "w-full bg-white border border-[#DDD8CB] px-4 py-3.5 text-[14px] text-[#0C1933] placeholder:text-[#A9ADB4] focus:outline-none focus:border-[#B08F3F] transition-colors";
const labelClass =
  "block text-[#0C1933] text-[10px] font-bold tracking-[0.16em] uppercase mb-2.5";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = form.subject || `Message from ${form.name}`;
    const body = [
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : null,
      "",
      form.message,
      "",
      "— Sent from the Hephzibah Group of Schools website",
    ]
      .filter(Boolean)
      .join("\n");

    window.location.href = `mailto:${SCHOOL_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="bg-white border border-[#DDD8CB] p-9 lg:p-12">
        <div className="w-12 h-12 border border-[#B08F3F] flex items-center justify-center mb-6">
          <svg className="w-5 h-5 text-[#B08F3F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
        <h3 className="text-[#0C1933] font-display text-[28px] font-normal mb-4 leading-snug">
          Your email app should now be open.
        </h3>
        <p className="text-[#55585F] text-[14.5px] leading-[1.8] mb-7 max-w-[460px]">
          Your message has been prepared as an email addressed to the school.
          Please press send in your email application to complete it.
        </p>
        <div className="border-t border-[#E8E4DA] pt-7 space-y-4">
          <p className="text-[#8A8D94] text-[12px] tracking-wide uppercase font-semibold">
            Or reach us directly
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={`tel:${SCHOOL_PHONE_TEL}`}
              className="bg-[#0C1933] text-white text-[11px] font-bold uppercase tracking-[0.14em] px-7 py-3.5 text-center hover:bg-[#B08F3F] transition-colors"
            >
              Call {SCHOOL_PHONE_DISPLAY}
            </a>
            <a
              href="https://wa.me/2348057924775"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#0C1933]/25 text-[#0C1933] text-[11px] font-bold uppercase tracking-[0.14em] px-7 py-3.5 text-center hover:border-[#B08F3F] hover:text-[#B08F3F] transition-colors"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
        <button
          onClick={() => setSent(false)}
          className="mt-8 text-[#8A8D94] text-[12px] underline underline-offset-4 hover:text-[#0C1933] transition-colors"
        >
          Edit my message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-[#DDD8CB] p-7 lg:p-10">
      <div className="grid sm:grid-cols-2 gap-6 mb-6">
        <div>
          <label htmlFor="c-name" className={labelClass}>
            Your Name <span className="text-[#B08F3F]">*</span>
          </label>
          <input
            id="c-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className={inputClass}
            placeholder="Full name"
          />
        </div>
        <div>
          <label htmlFor="c-phone" className={labelClass}>
            Phone Number <span className="text-[#B08F3F]">*</span>
          </label>
          <input
            id="c-phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            className={inputClass}
            placeholder="080 0000 0000"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6 mb-6">
        <div>
          <label htmlFor="c-email" className={labelClass}>
            Email Address
          </label>
          <input
            id="c-email"
            type="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            className={inputClass}
            placeholder="Optional"
          />
        </div>
        <div>
          <label htmlFor="c-subject" className={labelClass}>
            Subject
          </label>
          <input
            id="c-subject"
            type="text"
            value={form.subject}
            onChange={(e) => update("subject", e.target.value)}
            className={inputClass}
            placeholder="What is this about?"
          />
        </div>
      </div>

      <div className="mb-7">
        <label htmlFor="c-message" className={labelClass}>
          Your Message <span className="text-[#B08F3F]">*</span>
        </label>
        <textarea
          id="c-message"
          rows={5}
          required
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          className={`${inputClass} resize-none`}
          placeholder="How can we help?"
        />
      </div>

      <p className="text-[#8A8D94] text-[12.5px] leading-relaxed mb-7 border-l-2 border-[#DDD8CB] pl-4">
        Submitting opens your email application with this message prepared and
        addressed to the school. Nothing is stored on this website.
      </p>

      <button
        type="submit"
        className="w-full sm:w-auto bg-[#0C1933] text-white text-[11px] font-bold uppercase tracking-[0.14em] px-10 py-4 hover:bg-[#B08F3F] transition-colors duration-200"
      >
        Send Message
      </button>
    </form>
  );
}
