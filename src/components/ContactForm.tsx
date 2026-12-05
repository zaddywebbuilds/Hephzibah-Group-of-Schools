"use client";
import { useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="bg-[#FFFDF5] rounded-sm border border-green-100 p-10 text-center">
        <div className="text-4xl mb-4">✓</div>
        <h3 className="text-[#102248] font-black text-xl mb-3">Message Received</h3>
        <p className="text-gray-500 text-sm leading-relaxed">Thank you for getting in touch. We will respond to your message as soon as possible.</p>
        <p className="text-xs text-gray-400 mt-6 italic">
          Note: This is a demonstration form. No data has been submitted. To reach us directly, please use the phone number or WhatsApp link provided.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <p className="text-xs text-gray-400 italic bg-amber-50 border border-amber-100 rounded-sm px-4 py-3">
        This contact form is for demonstration. For immediate assistance, please call or WhatsApp us.
      </p>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-bold text-gray-600 mb-1.5">Your Name <span className="text-red-500">*</span></label>
          <input name="name" value={form.name} onChange={handleChange} required
            className="w-full border border-gray-200 rounded-sm px-4 py-2.5 text-sm focus:outline-none focus:border-[#C4891A] transition-colors" placeholder="Full name" />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-600 mb-1.5">Phone Number</label>
          <input name="phone" value={form.phone} onChange={handleChange} type="tel"
            className="w-full border border-gray-200 rounded-sm px-4 py-2.5 text-sm focus:outline-none focus:border-[#C4891A] transition-colors" placeholder="+234 ..." />
        </div>
      </div>
      <div>
        <label className="block text-xs font-bold text-gray-600 mb-1.5">Email Address <span className="text-red-500">*</span></label>
        <input name="email" value={form.email} onChange={handleChange} required type="email"
          className="w-full border border-gray-200 rounded-sm px-4 py-2.5 text-sm focus:outline-none focus:border-[#C4891A] transition-colors" placeholder="your@email.com" />
      </div>
      <div>
        <label className="block text-xs font-bold text-gray-600 mb-1.5">Subject <span className="text-red-500">*</span></label>
        <input name="subject" value={form.subject} onChange={handleChange} required
          className="w-full border border-gray-200 rounded-sm px-4 py-2.5 text-sm focus:outline-none focus:border-[#C4891A] transition-colors" placeholder="What is your enquiry about?" />
      </div>
      <div>
        <label className="block text-xs font-bold text-gray-600 mb-1.5">Message <span className="text-red-500">*</span></label>
        <textarea name="message" value={form.message} onChange={handleChange} required rows={5}
          className="w-full border border-gray-200 rounded-sm px-4 py-2.5 text-sm focus:outline-none focus:border-[#C4891A] transition-colors resize-none" placeholder="Your message..." />
      </div>
      <button type="submit" className="btn-gold w-full py-3.5 rounded-sm text-sm font-bold">
        Send Message
      </button>
    </form>
  );
}
