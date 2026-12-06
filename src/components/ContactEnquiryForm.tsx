"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { MessageSquare, Mail, AlertCircle } from "lucide-react";
import { EMAIL } from "@/lib/site";

const MACHINE_TYPES = [
  "Front Load Washing Machine",
  "Top Load Washing Machine",
  "Fully Automatic Washing Machine",
  "Semi-Automatic Washing Machine",
  "Not Sure / Other Washing Machine",
];

export default function ContactEnquiryForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [locality, setLocality] = useState("");
  const [machineType, setMachineType] = useState(MACHINE_TYPES[0]);
  const [issue, setIssue] = useState("");
  const [error, setError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  function validateFields(): boolean {
    if (!name.trim() || !phone.trim() || !locality.trim() || !issue.trim()) {
      setError(
        "Please fill in your name, phone number, Navi Mumbai locality, and a brief description of the washing machine issue."
      );
      setStatusMessage("");
      return false;
    }
    setError("");
    return true;
  }

  function buildFormattedMessage(): string {
    return [
      "Washing Machine Repair Enquiry",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Locality (Navi Mumbai): ${locality.trim()}`,
      `Machine Type: ${machineType}`,
      `Issue Description: ${issue.trim()}`,
    ].join("\n");
  }

  function handleWhatsAppSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validateFields()) return;

    const text = encodeURIComponent(buildFormattedMessage());
    const url = `https://wa.me/916388239273?text=${text}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setStatusMessage(
      "Your enquiry details have been prepared in WhatsApp. Please send the message there so we can review your locality and reply regarding availability."
    );
  }

  function handleEmailLaunch() {
    if (!validateFields()) return;

    const subject = encodeURIComponent(
      `Washing Machine Repair Enquiry - ${locality.trim()}`
    );
    const body = encodeURIComponent(buildFormattedMessage());
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setStatusMessage(
      "Your email app has been opened with your enquiry details. Please send the email so we can respond regarding availability."
    );
  }

  return (
    <form
      onSubmit={handleWhatsAppSubmit}
      noValidate
      className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-5"
    >
      <div className="space-y-1.5">
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
          Prepare a Service Enquiry
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Fill in your basic appliance and locality details below to send your enquiry directly via WhatsApp or Email. No account is created and no payment is collected online.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 bg-rose-50 border border-rose-200 text-rose-800 rounded-2xl p-3.5 text-xs sm:text-sm"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {statusMessage && (
        <div
          role="status"
          className="bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed"
        >
          {statusMessage}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label
            htmlFor="enquiry-name"
            className="block text-xs sm:text-sm font-bold text-slate-800"
          >
            Your Name
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Rahul Sharma"
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="enquiry-phone"
            className="block text-xs sm:text-sm font-bold text-slate-800"
          >
            Phone Number
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g., +91 98XXXXXXXX"
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label
            htmlFor="enquiry-locality"
            className="block text-xs sm:text-sm font-bold text-slate-800"
          >
            Sector / Locality in Navi Mumbai
          </label>
          <input
            id="enquiry-locality"
            name="locality"
            type="text"
            required
            value={locality}
            onChange={(e) => setLocality(e.target.value)}
            placeholder="e.g., Your Sector / Locality in Navi Mumbai"
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="enquiry-machine"
            className="block text-xs sm:text-sm font-bold text-slate-800"
          >
            Washing Machine Type
          </label>
          <select
            id="enquiry-machine"
            name="machineType"
            value={machineType}
            onChange={(e) => setMachineType(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none"
          >
            {MACHINE_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="enquiry-issue"
          className="block text-xs sm:text-sm font-bold text-slate-800"
        >
          Washing Machine Brand &amp; Issue
        </label>
        <textarea
          id="enquiry-issue"
          name="issue"
          rows={3}
          required
          value={issue}
          onChange={(e) => setIssue(e.target.value)}
          placeholder="Briefly describe the problem (e.g., LG front load not draining water or making noise during spin)."
          className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <button
          type="submit"
          className="flex-1 inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-5 py-3.5 rounded-xl transition-colors cursor-pointer"
        >
          <MessageSquare className="w-4 h-4 fill-current" />
          <span>Send via WhatsApp</span>
        </button>

        <button
          type="button"
          onClick={handleEmailLaunch}
          className="flex-1 inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-orange-600 text-white font-bold text-sm px-5 py-3.5 rounded-xl transition-colors cursor-pointer"
        >
          <Mail className="w-4 h-4" />
          <span>Send via Email</span>
        </button>
      </div>

      <p className="text-xs text-slate-500 leading-relaxed">
        By contacting us, you share only the details needed to review your service enquiry. Read our{" "}
        <Link
          href="/privacy-policy"
          className="text-orange-600 hover:text-orange-700 font-semibold underline underline-offset-2"
        >
          Privacy Policy
        </Link>{" "}
        for details on how customer information is handled.
      </p>
    </form>
  );
}
