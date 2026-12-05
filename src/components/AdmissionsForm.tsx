"use client";
import { useState } from "react";

export default function AdmissionsForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    parentName: "",
    childName: "",
    phone: "",
    email: "",
    section: "",
    message: "",
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="bg-white rounded-sm border border-green-100 shadow-sm p-10 text-center">
        <div className="text-4xl mb-4">✓</div>
        <h3 className="text-[#102248] font-black text-xl mb-3">Enquiry Received</h3>
        <p className="text-gray-500 text-sm leading-relaxed">
          Thank you for your interest in Hephzibah Group of Schools. Our admissions team will review your enquiry and contact you shortly.
        </p>
        <p className="text-xs text-gray-400 mt-6 italic">
          Note: This is a demonstration form. No data has been submitted. To complete your enquiry, please call or WhatsApp us directly.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href="tel:+2348000000000" className="btn-gold px-5 py-2.5 rounded-sm text-xs font-bold inline-flex items-center gap-2">
            Call Us Now
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-sm border border-gray-100 shadow-sm p-8 space-y-5">
      <p className="text-xs text-gray-400 italic bg-amber-50 border border-amber-100 rounded-sm px-4 py-3">
        This enquiry form is for demonstration. For immediate assistance, please call or WhatsApp our admissions team.
      </p>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-bold text-gray-600 mb-1.5">Parent / Guardian Name <span className="text-red-500">*</span></label>
          <input name="parentName" value={form.parentName} onChange={handleChange} required
            className="w-full border border-gray-200 rounded-sm px-4 py-2.5 text-sm focus:outline-none focus:border-[#C4891A] transition-colors" placeholder="Your full name" />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-600 mb-1.5">Child&apos;s Name <span className="text-red-500">*</span></label>
          <input name="childName" value={form.childName} onChange={handleChange} required
            className="w-full border border-gray-200 rounded-sm px-4 py-2.5 text-sm focus:outline-none focus:border-[#C4891A] transition-colors" placeholder="Child's full name" />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-bold text-gray-600 mb-1.5">Phone Number <span className="text-red-500">*</span></label>
          <input name="phone" value={form.phone} onChange={handleChange} required type="tel"
            className="w-full border border-gray-200 rounded-sm px-4 py-2.5 text-sm focus:outline-none focus:border-[#C4891A] transition-colors" placeholder="+234 ..." />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-600 mb-1.5">Email Address</label>
          <input name="email" value={form.email} onChange={handleChange} type="email"
            className="w-full border border-gray-200 rounded-sm px-4 py-2.5 text-sm focus:outline-none focus:border-[#C4891A] transition-colors" placeholder="your@email.com" />
        </div>
      </div>
      <div>
        <label className="block text-xs font-bold text-gray-600 mb-1.5">Section of Interest <span className="text-red-500">*</span></label>
        <select name="section" value={form.section} onChange={handleChange} required
          className="w-full border border-gray-200 rounded-sm px-4 py-2.5 text-sm focus:outline-none focus:border-[#C4891A] transition-colors bg-white">
          <option value="">Select a section</option>
          <option value="creche">Creche (3 months – 1 year)</option>
          <option value="nursery">Nursery (2 – 5 years)</option>
          <option value="primary">Primary (6 – 12 years)</option>
          <option value="secondary">Secondary (13 – 18 years)</option>
        </select>
      </div>
      <div>
        <label className="block text-xs font-bold text-gray-600 mb-1.5">Additional Message</label>
        <textarea name="message" value={form.message} onChange={handleChange} rows={4}
          className="w-full border border-gray-200 rounded-sm px-4 py-2.5 text-sm focus:outline-none focus:border-[#C4891A] transition-colors resize-none" placeholder="Any questions or additional information..." />
      </div>
      <button type="submit" className="btn-gold w-full py-3.5 rounded-sm text-sm font-bold">
        Submit Enquiry
      </button>
    </form>
  );
}
