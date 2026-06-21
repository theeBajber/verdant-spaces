"use client";

import { useState } from "react";
import { Share, Check } from "@phosphor-icons/react/dist/ssr";

export function ShareButton({ title, url }: { title: string; url?: string }) {
  const [copied, setCopied] = useState(false);

  function fallbackCopy(text: string) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }

  function handleShare() {
    const base = typeof window !== "undefined" ? window.location.origin : "";
    const shareUrl = url ? `${base}${url}` : window.location.href;

    if (typeof navigator !== "undefined" && navigator.share) {
      navigator.share({ title, url: shareUrl }).catch(() => {
        fallbackCopy(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
      return;
    }

    fallbackCopy(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      onClick={handleShare}
      className="w-12 h-12 flex items-center justify-center border border-secondary text-secondary rounded-xl hover:bg-secondary hover:text-on-secondary transition-all"
      aria-label={copied ? "Copied!" : "Share"}
    >
      {copied ? <Check size={18} weight="bold" /> : <Share size={18} />}
    </button>
  );
}
