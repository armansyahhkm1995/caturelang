"use client";

import React, { useEffect, useState } from "react";
import { MessageCircle, X, ArrowUp, ExternalLink } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { SITE_CONFIG } from "@/data/content";

export default function FloatingWhatsApp() {
  const { lang } = useLang();
  const [open, setOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 450);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const buildWaUrl = (message: string) =>
    `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;

  const topics = [
    {
      label: { en: "EPC & Construction Inquiry", id: "Konsultasi Proyek EPC & Konstruksi" },
      msg: {
        en: "Hello PT Catur Elang Perkasa team, I would like to discuss an EPC / Construction project inquiry.",
        id: "Halo tim PT Catur Elang Perkasa, saya ingin berkonsultasi mengenai kebutuhan proyek EPC / Konstruksi.",
      },
    },
    {
      label: { en: "O&M / Maintenance Support", id: "Layanan O&M & Pemeliharaan" },
      msg: {
        en: "Hello PT Catur Elang Perkasa team, I would like information about your Operation & Maintenance (O&M) services.",
        id: "Halo tim PT Catur Elang Perkasa, saya ingin menanyakan informasi layanan Operation & Maintenance (O&M).",
      },
    },
    {
      label: { en: "Vendor / General Question", id: "Informasi Umum / Vendor" },
      msg: {
        en: "Hello PT Catur Elang Perkasa team, I have a general inquiry regarding partnership or company information.",
        id: "Halo tim PT Catur Elang Perkasa, saya memiliki pertanyaan umum terkait kerja sama atau informasi perusahaan.",
      },
    },
  ];

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {/* Dual-Speed Quick Topic Picker — ZERO 5-field form gate! */}
      {open && (
        <div
          role="dialog"
          aria-label={lang === "en" ? "WhatsApp quick chat" : "Chat cepat WhatsApp"}
          className="w-[300px] sm:w-[320px] rounded-xl bg-white shadow-2xl border border-gray-200 overflow-hidden"
        >
          <div className="bg-[#128C7E] text-white px-4 py-3 flex items-center justify-between">
            <div>
              <p className="text-sm font-bold leading-tight">
                {lang === "en" ? "Quick WhatsApp Chat" : "Chat Cepat WhatsApp"}
              </p>
              <p className="text-[11px] text-white/85">
                {lang === "en" ? "Direct to our team — no form required" : "Langsung ke tim kami — tanpa form"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={lang === "en" ? "Close chat menu" : "Tutup menu chat"}
              className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-3 space-y-2">
            <p className="text-xs text-gray-600 px-1">
              {lang === "en"
                ? "Select a topic to open WhatsApp directly:"
                : "Pilih topik untuk langsung membuka WhatsApp:"}
            </p>
            {topics.map((t, i) => (
              <a
                key={i}
                href={buildWaUrl(t.msg[lang])}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] px-3 py-2.5 rounded-lg border border-gray-200 hover:border-[#25D366] hover:bg-emerald-50 text-sm font-medium text-gray-800 flex items-center justify-between transition-colors"
              >
                <span>{t.label[lang]}</span>
                <ExternalLink className="w-4 h-4 text-[#128C7E] shrink-0" />
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Cleanly spaced controls so FAB WhatsApp NEVER overlaps Back-to-Top */}
      <div className="flex items-center gap-2.5">
        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label={lang === "en" ? "Back to top" : "Kembali ke atas"}
            className="w-11 h-11 rounded-full bg-[#1b2d6b] hover:bg-[#294295] text-white shadow-lg flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={lang === "en" ? "Chat on WhatsApp" : "Chat via WhatsApp"}
          className="h-12 px-4 rounded-full bg-[#25D366] hover:bg-[#1fb858] text-white font-bold text-sm shadow-lg inline-flex items-center gap-2 transition-colors cursor-pointer"
        >
          {open ? <X className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}
          <span className="hidden sm:inline">WhatsApp</span>
        </button>
      </div>
    </div>
  );
}
