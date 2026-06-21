"use client";

import { useState, useRef, useEffect, FormEvent, KeyboardEvent } from "react";
import { Chat, X, PaperPlaneTilt } from "@phosphor-icons/react/dist/ssr";

interface ChatMessage {
  role: "bot" | "user";
  text: string;
}

const canned: Record<string, string> = {
  hello:
    "Welcome to Verdant Spaces. I'm your concierge. Feel free to ask about our properties, interior design services, our story, or book a consultation.",
  about:
    "Verdant Spaces is a luxury real estate and design brand based in Kenya. We curate exceptional properties — from Nairobi villas to coastal retreats — and offer bespoke interior decor services that fuse Middle Eastern elegance with local artisan craftsmanship.",
  properties:
    "We currently feature three exclusive properties: The Al-Zaitun Villa (Nairobi, KES 38M), Coastal Sanctuary (Diani, KES 32M), and The Sky Atrium (Nairobi, KES 18.5M), plus The Swahili Suite (inquire for pricing). Each property blends modern luxury with cultural authenticity. Browse them all on our Properties page.",
  decor:
    "Our interior decor service blends Middle Eastern architectural patterns with Kenyan materials — full redesigns, curated styling, and soulful transformations. Would you like me to have someone reach out about a consultation?",
  pricing:
    "Our properties range from KES 18.5M to KES 38M. For exact pricing, payment plans, and availability, it's best to speak with one of our specialists. Would you like to schedule a call?",
  location:
    "We have properties in Nairobi and along the Kenyan coast, including Diani. Each property offers a unique blend of luxury and cultural authenticity.",
  owner:
    "Verdant Spaces was founded by Alwiya Adnan, whose vision is to create soulful sanctuaries that blend Middle Eastern architectural patterns with Kenyan materials and craftsmanship.",
  services:
    "We offer two core services: luxury property sales (residential villas, apartments, and coastal retreats) and bespoke interior decor (full redesigns, curated styling, and consultations). Both services are tailored to clients who value cultural authenticity and modern luxury.",
  process:
    "Our process begins with a consultation to understand your vision. For property buyers, we curate a shortlist of exclusive listings, arrange viewings, and guide you through acquisition. For interior decor, we start with a site assessment, then move to concept design, material sourcing, and final installation.",
  contact:
    "You can reach us through our Contact page, email us directly, or use the form here in the chat to book a consultation. We typically respond within 24 hours.",
  why:
    "Verdant Spaces stands out for our unique fusion of Middle Eastern design heritage with Kenyan craftsmanship. Every property and interior project is treated as a soulful sanctuary — not just a space, but an experience. We also offer personalized concierge-level service throughout your journey.",
  vision:
    "Our vision is to redefine luxury living in Kenya by creating spaces that honour cultural roots while embracing modern elegance. We believe every home should tell a story.",
  thanks:
    "You're most welcome! If you ever have more questions, I'm here to help. Feel free to browse our Properties or Our Story page in the meantime.",
  bye:
    "Thank you for visiting Verdant Spaces. Wishing you a wonderful day. Feel free to come back anytime you need assistance.",
  office:
    "We are based in Kenya, with properties in Nairobi and the coastal region. You can reach us through our Contact page for specific office locations and appointments.",
};

function botReply(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes("hello") || lower.includes("hi ") || lower === "hi") return canned.hello;
  if (lower.includes("about") || lower.includes("what is") || lower.includes("what do you") || lower.includes("who are you") || lower.includes("tell me about")) return canned.about;
  if (lower.includes("property") || lower.includes("villa") || lower.includes("home") || lower.includes("available") || lower.includes("list") || lower.includes("offer")) return canned.properties;
  if (lower.includes("decor") || lower.includes("interior") || lower.includes("design") || lower.includes("furnish")) return canned.decor;
  if (lower.includes("price") || lower.includes("cost") || lower.includes("how much")) return canned.pricing;
  if (lower.includes("owner") || lower.includes("founder") || lower.includes("who owns") || lower.includes("behind") || lower.includes("alwiya") || lower.includes("adnan")) return canned.owner;
  if (lower.includes("service") || lower.includes("offer") || lower.includes("do you do")) return canned.services;
  if (lower.includes("process") || lower.includes("how it work") || lower.includes("step") || lower.includes("how do i")) return canned.process;
  if (lower.includes("contact") || lower.includes("email") || lower.includes("phone") || lower.includes("reach")) return canned.contact;
  if (lower.includes("why") || lower.includes("different") || lower.includes("unique") || lower.includes("stand out")) return canned.why;
  if (lower.includes("vision") || lower.includes("mission") || lower.includes("philosophy") || lower.includes("believe")) return canned.vision;
  if (lower.includes("thank") || lower.includes("thanks")) return canned.thanks;
  if (lower.includes("bye") || lower.includes("goodbye") || lower.includes("see you")) return canned.bye;
  if (lower.includes("location") || lower.includes("where") || lower.includes("nairobi") || lower.includes("diani") || lower.includes("based") || lower.includes("office")) return canned.location;
  return "That's a great question. I can help with properties, interior design, our story, or booking a consultation. What would you like to know more about?";
}

export function Chatbot({ t }: { t: { label: string } }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "bot", text: "Welcome to Verdant Spaces. I'm your concierge — ask me anything about our properties, services, or book a consultation." },
  ]);
  const [input, setInput] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, showForm]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;

    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);

    if (trimmed.toLowerCase().includes("consult") || trimmed.toLowerCase().includes("book")) {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { role: "bot", text: "Please share your name and email below, and one of our team will reach out within 24 hours." },
        ]);
        setShowForm(true);
      }, 300);
    } else {
      setTimeout(() => {
        setMessages((prev) => [...prev, { role: "bot", text: botReply(trimmed) }]);
      }, 300);
    }

    setInput("");
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") sendMessage(input);
  }

  async function handleFormSubmit(e: FormEvent) {
    e.preventDefault();
    if (!formName || !formEmail) return;
    setSending(true);

    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formName,
          email: formEmail,
          subject: "Chatbot Consultation Request",
          message: `Contact request via chatbot.\nName: ${formName}\nEmail: ${formEmail}`,
        }),
      });
    } catch {
      // silent fail
    }

    setSending(false);
    setSubmitted(true);
    setMessages((prev) => [
      ...prev,
      {
        role: "bot",
        text: "Thank you. We'll be in touch within 24 hours. In the meantime, feel free to browse our Properties or Our Story page.",
      },
    ]);
  }

  function resetChat() {
    setMessages([
      { role: "bot", text: "Welcome to Verdant Spaces. I'm your concierge — ask me anything about our properties, services, or book a consultation." },
    ]);
    setInput("");
    setShowForm(false);
    setSubmitted(false);
    setFormName("");
    setFormEmail("");
  }

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-8 right-8 w-14 h-14 bg-primary text-on-primary rounded-full flex items-center justify-center z-50 shadow-[0_4px_20px_rgba(0,82,73,0.35)] hover:scale-110 transition-transform active:scale-95"
        aria-label={t.label}
      >
        {open ? (
          <X size={24} weight="bold" />
        ) : (
          <Chat size={24} weight="fill" className="text-[#ffd700]" />
        )}
      </button>

      {open && (
        <div className="fixed bottom-24 right-4 sm:right-8 w-[calc(100vw-2rem)] sm:w-[380px] h-[500px] md:h-[560px] max-h-[calc(100vh-8rem)] bg-surface rounded-2xl shadow-2xl border border-outline-variant/20 flex flex-col z-50 overflow-hidden">
          <div className="bg-primary text-on-primary px-6 py-5 shrink-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-h3 text-sm tracking-wide">VERDANT SPACES</p>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ffd700]" />
                  <p className="text-xs text-on-primary/70 tracking-wider">CONCIERGE</p>
                </div>
              </div>
              {messages.length > 1 && (
                <button onClick={resetChat} className="text-xs text-on-primary/60 hover:text-on-primary transition-colors tracking-wider">
                  CLEAR
                </button>
              )}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-surface-container-low">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] px-4 py-3 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-primary text-on-primary"
                      : "bg-surface text-on-surface"
                  }`}
                  style={{
                    borderRadius: msg.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {showForm && !submitted && (
              <div className="bg-surface rounded-xl p-4 border border-outline-variant/20">
                <form onSubmit={handleFormSubmit} className="space-y-3">
                  <input
                    className="w-full bg-surface-container-high border-b border-primary/20 focus:border-primary focus:outline-none p-2.5 text-sm"
                    placeholder="Your Name"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    required
                  />
                  <input
                    className="w-full bg-surface-container-high border-b border-primary/20 focus:border-primary focus:outline-none p-2.5 text-sm"
                    placeholder="Your Email"
                    type="email"
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    required
                  />
                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full bg-primary text-on-primary py-2.5 rounded-xl font-bold text-sm hover:opacity-90 transition-all disabled:opacity-50 flex items-center justify-center gap-2 tracking-wide"
                  >
                    {sending ? "SENDING..." : "SUBMIT"}
                    <PaperPlaneTilt size={14} weight="bold" />
                  </button>
                </form>
              </div>
            )}

            <div ref={endRef} />
          </div>

          <div className="p-3 bg-surface border-t border-outline-variant/10 shrink-0">
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                ref={inputRef}
                className="flex-1 bg-surface-container-high border border-outline-variant/20 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary/40 transition-colors"
                placeholder="Type a message..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="w-10 h-10 bg-primary text-on-primary rounded-xl flex items-center justify-center shrink-0 hover:opacity-90 transition-all disabled:opacity-30"
              >
                <PaperPlaneTilt size={16} weight="bold" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
