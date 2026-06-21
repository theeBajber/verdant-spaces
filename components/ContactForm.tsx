"use client";

import { useState, FormEvent, useEffect } from "react";

interface FormDict {
  fullName: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  interestLabel: string;
  interestOptions: readonly string[];
  messageLabel: string;
  messagePlaceholder: string;
  submitBtn: string;
  successMsg?: string;
  errorMsg?: string;
}

export function ContactForm({ t, initialSubject = "", initialMessage = "" }: { t: FormDict; initialSubject?: string; initialMessage?: string }) {
  const defaultOption = t.interestOptions.find(
    (o) => initialSubject.toLowerCase().includes(o.toLowerCase().split(" ")[0].toLowerCase()),
  ) ?? t.interestOptions[0] ?? "";

  useEffect(() => {
    if (initialSubject || initialMessage) {
      const el = document.getElementById("contact-form");
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
      }
    }
  }, [initialSubject, initialMessage]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(defaultOption);
  const [message, setMessage] = useState(initialMessage);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!res.ok) throw new Error("Failed to send");

      setStatus("success");
      setName("");
      setEmail("");
      setSubject(t.interestOptions[0] ?? "");
      setMessage("");
    } catch {
      setStatus("error");
    }
  }

  return (
      <form onSubmit={handleSubmit} className="bg-white p-10 rounded-xl shadow-[0_4px_20px_rgba(212,119,60,0.08)] border border-outline-variant/20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="flex flex-col gap-2">
          <label className="font-label-caps text-label-caps text-on-surface-variant uppercase">
            {t.fullName}
          </label>
          <input
            className="w-full bg-surface-container-low border-b border-secondary/30 focus:border-secondary focus:outline-none transition-all p-3"
            placeholder={t.namePlaceholder}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            type="text"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="font-label-caps text-label-caps text-on-surface-variant uppercase">
            {t.emailLabel}
          </label>
          <input
            className="w-full bg-surface-container-low border-b border-secondary/30 focus:border-secondary focus:outline-none transition-all p-3"
            placeholder={t.emailPlaceholder}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            type="email"
          />
        </div>
      </div>
      <div className="flex flex-col gap-2 mb-8">
        <label className="font-label-caps text-label-caps text-on-surface-variant uppercase">
          {t.interestLabel}
        </label>
        <select
          className="w-full bg-surface-container-low border-b border-secondary/30 focus:border-secondary focus:outline-none transition-all p-3"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        >
          {t.interestOptions.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-2 mb-8">
        <label className="font-label-caps text-label-caps text-on-surface-variant uppercase">
          {t.messageLabel}
        </label>
        <textarea
          className="w-full bg-surface-container-low border-b border-secondary/30 focus:border-secondary focus:outline-none transition-all p-3 h-32 resize-none"
          placeholder={t.messagePlaceholder}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
      </div>

      {status === "success" && (
        <p className="text-green-700 bg-green-100 px-4 py-3 rounded-xl mb-4 text-sm">
          {t.successMsg || "Thank you! Your message has been sent. We'll be in touch shortly."}
        </p>
      )}
      {status === "error" && (
        <p className="text-red-700 bg-red-100 px-4 py-3 rounded-xl mb-4 text-sm">
          {t.errorMsg || "Something went wrong. Please try again or email us directly at hello@verdantspaces.com."}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full bg-primary text-on-primary py-4 rounded-xl font-bold uppercase tracking-widest hover:opacity-90 transition-all disabled:opacity-50"
      >
        {status === "loading" ? "Sending..." : t.submitBtn}
      </button>
    </form>
  );
}
