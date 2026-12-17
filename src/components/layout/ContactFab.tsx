import { Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";

/** Floating call / WhatsApp buttons — most visitors will contact the workshop from a phone. */
export function ContactFab() {
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-2.5 print:hidden">
      <a
        href={`https://wa.me/${siteConfig.whatsapp}`}
        target="_blank"
        rel="noreferrer noopener"
        aria-label="Chat on WhatsApp"
        className="focus-ring inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#1fa855] text-white shadow-lg shadow-black/20 transition-transform hover:scale-105"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </a>
      <a
        href={`tel:${siteConfig.phones[0].tel}`}
        aria-label={`Call ${siteConfig.phones[0].display}`}
        className="focus-ring inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-orange to-gold text-white shadow-lg shadow-orange/40 transition-transform hover:scale-105"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
      </a>
    </div>
  );
}
