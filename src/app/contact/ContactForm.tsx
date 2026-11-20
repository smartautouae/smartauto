"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { submitLeadToWhatsApp } from "@/lib/leadToWhatsApp";

const gold     = "#C9A84C";
const goldGrad = "linear-gradient(135deg,#C9A84C,#E8C96A)";
const cardBg   = "rgba(255,255,255,0.02)";
const cardBdr  = "rgba(255,255,255,0.06)";

const services = [
  "Car Window Tinting",
  "Paint Protection Film (PPF)",
  "Color PPF",
  "Nano Ceramic Coating",
  "Car Detailing and Polishing",
  "Car Wrapping",
  "Villa Window Tinting",
  "Commercial Window Tinting",
  "Switchable Smart Film",
  "Surface Protection Films",
];

export default function ContactForm() {
  const [formError, setFormError] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    if (!name || !phone) {
      setFormError("Please fill in your name and phone number.");
      return;
    }
    setFormError("");
    submitLeadToWhatsApp({
      formName: "contact_page",
      service: String(data.get("service") || ""),
      branch: String(data.get("branch") || ""),
      fields: {
        "Name": name,
        "Phone": phone,
        "Email": String(data.get("email") || ""),
        "Service": String(data.get("service") || ""),
        "Branch": String(data.get("branch") || ""),
        "Message": String(data.get("message") || ""),
      },
      source: "smartautouae.ae",
    });
  };

  return (
    <div className="rounded-2xl border p-8"
      style={{ border: `1px solid ${cardBdr}`, background: cardBg }}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">

        {/* Name + Phone row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2">
            <label className="text-[12px] font-semibold"
              style={{ color: "rgba(255,255,255,0.5)" }}>
              Full Name <span style={{ color: gold }}>*</span>
            </label>
            <input
              type="text"
              name="name"
              required
              placeholder="Your name"
              className="w-full rounded-xl px-4 py-3 text-[13px] outline-none transition-all duration-200 focus:border-[rgba(201,168,76,0.5)] placeholder:text-[rgba(255,255,255,0.18)]"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", color: "#fff" }}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-[12px] font-semibold"
              style={{ color: "rgba(255,255,255,0.5)" }}>
              Phone / WhatsApp <span style={{ color: gold }}>*</span>
            </label>
            <input
              type="tel"
              name="phone"
              required
              placeholder="+971 5X XXX XXXX"
              className="w-full rounded-xl px-4 py-3 text-[13px] outline-none transition-all duration-200 focus:border-[rgba(201,168,76,0.5)] placeholder:text-[rgba(255,255,255,0.18)]"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", color: "#fff" }}
            />
          </div>
        </div>

        {/* Email */}
        <div className="flex flex-col gap-2">
          <label className="text-[12px] font-semibold"
            style={{ color: "rgba(255,255,255,0.5)" }}>
            Email Address
          </label>
          <input
            type="email"
            name="email"
            placeholder="your@email.com"
            className="w-full rounded-xl px-4 py-3 text-[13px] outline-none transition-all duration-200 focus:border-[rgba(201,168,76,0.5)] placeholder:text-[rgba(255,255,255,0.18)]"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", color: "#fff" }}
          />
        </div>

        {/* Service dropdown */}
        <div className="flex flex-col gap-2">
          <label className="text-[12px] font-semibold"
            style={{ color: "rgba(255,255,255,0.5)" }}>
            Service Required <span style={{ color: gold }}>*</span>
          </label>
          <select
            name="service"
            required
            defaultValue=""
            className="w-full rounded-xl px-4 py-3 text-[13px] outline-none transition-all duration-200"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.7)", appearance: "none" }}>
            <option value="" disabled style={{ background: "#111" }}>Select a service…</option>
            {services.map((s) => (
              <option key={s} value={s} style={{ background: "#111", color: "#fff" }}>{s}</option>
            ))}
            <option value="Other" style={{ background: "#111", color: "#fff" }}>Other / Not Sure</option>
          </select>
        </div>

        {/* Location dropdown */}
        <div className="flex flex-col gap-2">
          <label className="text-[12px] font-semibold"
            style={{ color: "rgba(255,255,255,0.5)" }}>
            Nearest Branch / Location
          </label>
          <select
            name="branch"
            defaultValue=""
            className="w-full rounded-xl px-4 py-3 text-[13px] outline-none"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.7)", appearance: "none" }}>
            <option value="" style={{ background: "#111" }}>Select a branch…</option>
            <option value="MotorCity" style={{ background: "#111", color: "#fff" }}>MotorCity, Dubai · 11AM–9PM</option>
            <option value="Al Quoz" style={{ background: "#111", color: "#fff" }}>Al Quoz, Dubai · 11AM–9:30PM</option>
            <option value="Mirdif" style={{ background: "#111", color: "#fff" }}>Mirdif · Uptown Mall, Dubai · 11AM–10PM</option>
            <option value="Sharjah" style={{ background: "#111", color: "#fff" }}>Central Mall, Sharjah · 10AM–10PM</option>
            <option value="On-Site Visit" style={{ background: "#111", color: "#fff" }}>On-Site Visit (Villa / Commercial)</option>
          </select>
        </div>

        {/* Message */}
        <div className="flex flex-col gap-2">
          <label className="text-[12px] font-semibold"
            style={{ color: "rgba(255,255,255,0.5)" }}>
            Message / Additional Details
          </label>
          <textarea
            name="message"
            rows={4}
            placeholder="Tell us about your project - number of windows, car model, property type, etc."
            className="w-full rounded-xl px-4 py-3 text-[13px] outline-none resize-none transition-all duration-200 focus:border-[rgba(201,168,76,0.5)] placeholder:text-[rgba(255,255,255,0.18)]"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", color: "#fff" }}
          />
        </div>

        {formError && (
          <p className="text-[12px]" style={{ color: "#f87171" }}>{formError}</p>
        )}

        {/* Submit */}
        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-[14px] text-black cursor-pointer transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5"
          style={{ background: goldGrad, boxShadow: "0 4px 20px rgba(201,168,76,0.3)", border: "none" }}>
          Send Enquiry <ArrowRight size={15} />
        </button>

        <p className="text-center text-[11px]" style={{ color: "rgba(255,255,255,0.2)" }}>
          Or contact us directly on{" "}
          <a href="https://wa.me/971567269666" target="_blank" rel="noopener noreferrer"
            className="no-underline" style={{ color: "rgba(201,168,76,0.6)" }}>
            WhatsApp
          </a>{" "}
          for an instant response.
        </p>
      </form>
    </div>
  );
}
