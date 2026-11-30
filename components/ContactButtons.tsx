"use client";

import { useLocale } from "@/lib/i18n";

const WHATSAPP_NUMBER = "212522558900";
const SALON_EMAIL = "salon@vantamotor.ma";

function ChatIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
      <path d="M12.04 2c-5.5 0-9.96 4.36-9.96 9.74 0 1.72.46 3.4 1.34 4.88L2 22l5.5-1.4a10.2 10.2 0 0 0 4.54 1.06c5.5 0 9.96-4.36 9.96-9.74C22 6.36 17.54 2 12.04 2Zm0 17.7c-1.45 0-2.87-.38-4.1-1.1l-.3-.18-3.05.78.8-2.9-.2-.3a7.9 7.9 0 0 1-1.23-4.26c0-4.38 3.62-7.94 8.08-7.94 4.45 0 8.07 3.56 8.07 7.94 0 4.38-3.62 7.95-8.07 7.95Zm4.42-5.94c-.24-.12-1.44-.7-1.66-.78-.22-.08-.38-.12-.55.12-.16.24-.63.78-.77.94-.14.16-.28.18-.52.06-.24-.12-1.02-.37-1.94-1.18-.72-.63-1.2-1.4-1.34-1.64-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.3-.75-1.78-.2-.47-.4-.4-.55-.4h-.47c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.46-.07 1.44-.59 1.64-1.15.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </svg>
  );
}

const BASE =
  "glass inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/85 transition hover:text-white active:scale-[0.98]";

export default function ContactButtons({ className = "" }: { className?: string }) {
  const { t } = useLocale();

  // Prefills follow the active language, so the message arrives as written.
  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    t("contact.whatsappText")
  )}`;
  const emailHref = `mailto:${SALON_EMAIL}?subject=${encodeURIComponent(
    t("contact.emailSubject")
  )}`;

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noreferrer"
        className={`${BASE} hover:bg-[#25D366]/15`}
      >
        <span className="text-[#25D366]">
          <ChatIcon />
        </span>
        {t("contact.whatsapp")}
      </a>
      <a href={emailHref} className={`${BASE} hover:bg-blue-500/15`}>
        <span className="text-blue-400">
          <MailIcon />
        </span>
        {t("contact.email")}
      </a>
    </div>
  );
}
