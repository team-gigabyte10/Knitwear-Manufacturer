import React from "react";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";

export function FloatingWhatsApp() {
  if (!siteConfig.whatsapp) return null;

  const href = `https://wa.me/${siteConfig.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
    "Hello Softex, I would like to inquire about custom OEM/ODM sweater production."
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full bg-sage px-4 py-3 text-xs font-medium uppercase tracking-wider text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-foreground"
    >
      <MessageCircle className="h-4 w-4" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
